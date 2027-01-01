import { randomUUID } from 'node:crypto';
import sharp from 'sharp';
import {
  createPetPhotoAdminClient,
  deletePhotoIfUnreferenced,
  isSameOriginRequest,
  isUuid,
  MAX_PET_PHOTO_BYTES,
  PET_PHOTO_BUCKET,
  requireOwnerContext,
} from '../../../../../lib/pet-photo-server';

export const runtime = 'nodejs';

const MAX_IMAGE_PIXELS = 40_000_000;
const allowedMimeTypes = new Map([
  ['image/jpeg', 'jpeg'],
  ['image/png', 'png'],
  ['image/webp', 'webp'],
]);

function logCleanupFailure(error: unknown) {
  console.error('Pet photo object cleanup failed.', error);
}

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  let uploadedPath: string | null = null;
  let admin: ReturnType<typeof createPetPhotoAdminClient> | null = null;

  try {
    if (!isSameOriginRequest(request)) {
      return Response.json({ error: 'This request is not allowed.' }, { status: 403 });
    }

    const owner = await requireOwnerContext();
    if (!owner.ok) return owner.response;

    const { id: petId } = await context.params;
    if (!isUuid(petId)) return Response.json({ error: 'Invalid pet ID.' }, { status: 400 });

    const { data: pet, error: petError } = await owner.supabase
      .from('pets')
      .select('id,photo_path')
      .eq('id', petId)
      .eq('owner_id', owner.user.id)
      .maybeSingle();

    if (petError) return Response.json({ error: 'We could not verify this pet.' }, { status: 503 });
    if (!pet) return Response.json({ error: 'Pet not found.' }, { status: 404 });

    let formData: FormData;
    try {
      formData = await request.formData();
    } catch {
      return Response.json({ error: 'Choose a valid image file.' }, { status: 400 });
    }

    const file = formData.get('photo');
    if (!(file instanceof File)) {
      return Response.json({ error: 'Choose an image file.' }, { status: 400 });
    }
    if (file.size > MAX_PET_PHOTO_BYTES) {
      return Response.json({ error: 'Choose an image no larger than 4 MB.' }, { status: 413 });
    }

    const expectedFormat = allowedMimeTypes.get(file.type);
    if (!expectedFormat) {
      return Response.json({ error: 'Use a JPEG, PNG, or WebP image.' }, { status: 415 });
    }

    const input = Buffer.from(await file.arrayBuffer());
    let normalized: Buffer;
    try {
      const image = sharp(input, { limitInputPixels: MAX_IMAGE_PIXELS });
      const metadata = await image.metadata();
      if (metadata.format !== expectedFormat) {
        return Response.json({ error: 'The file contents do not match the selected image type.' }, { status: 415 });
      }

      normalized = await sharp(input, { limitInputPixels: MAX_IMAGE_PIXELS })
        .rotate()
        .resize({ width: 2048, height: 2048, fit: 'inside', withoutEnlargement: true })
        .jpeg({ quality: 85, mozjpeg: true })
        .toBuffer();
    } catch {
      return Response.json({ error: 'The image could not be decoded safely.' }, { status: 415 });
    }

    if (normalized.byteLength > MAX_PET_PHOTO_BYTES) {
      return Response.json({ error: 'The processed image is too large. Choose a smaller image.' }, { status: 413 });
    }

    admin = createPetPhotoAdminClient();
    uploadedPath = `${owner.user.id}/${pet.id}/${randomUUID()}.jpg`;

    const { error: uploadError } = await admin.storage
      .from(PET_PHOTO_BUCKET)
      .upload(uploadedPath, normalized, {
        cacheControl: '3600',
        contentType: 'image/jpeg',
        upsert: false,
      });

    if (uploadError) {
      const cleanup = await deletePhotoIfUnreferenced(admin, uploadedPath);
      if (cleanup.error) logCleanupFailure(cleanup.error);
      return Response.json({ error: 'The new photo could not be uploaded.' }, { status: 502 });
    }

    const { data: oldPath, error: pointerError } = await admin.rpc('set_pet_photo_path', {
      p_owner_id: owner.user.id,
      p_pet_id: pet.id,
      p_photo_path: uploadedPath,
    });

    const { data: currentPet, error: verifyError } = await owner.supabase
      .from('pets')
      .select('photo_path')
      .eq('id', pet.id)
      .eq('owner_id', owner.user.id)
      .maybeSingle();

    if (verifyError || !currentPet) {
      console.error('Pet photo pointer could not be verified after upload.', verifyError);
      return Response.json(
        { error: 'The photo save could not be confirmed. Refresh before trying again.' },
        { status: 503 },
      );
    }

    if (currentPet.photo_path !== uploadedPath) {
      const cleanup = await deletePhotoIfUnreferenced(admin, uploadedPath);
      if (cleanup.error) logCleanupFailure(cleanup.error);
      return Response.json(
        { error: pointerError ? 'The new photo could not be saved. Your existing photo was kept.' : 'The photo save could not be confirmed.' },
        { status: 502 },
      );
    }

    if (pointerError) {
      console.error('Photo RPC returned an error after the new pointer was observed.', pointerError);
    }

    const previousPath = typeof oldPath === 'string' ? oldPath : pet.photo_path;
    let cleanupWarning = false;
    if (previousPath && previousPath !== uploadedPath) {
      const cleanup = await deletePhotoIfUnreferenced(admin, previousPath);
      cleanupWarning = !cleanup.deleted;
      if (cleanup.error) logCleanupFailure(cleanup.error);
    }

    const { data: signedPhoto, error: signedUrlError } = await owner.supabase.storage
      .from(PET_PHOTO_BUCKET)
      .createSignedUrl(uploadedPath, 15 * 60);

    if (signedUrlError) {
      console.error('Pet photo was saved but its preview URL could not be created.', signedUrlError);
    }

    return Response.json({
      photoPath: uploadedPath,
      photoUrl: signedPhoto?.signedUrl ?? null,
      cleanupWarning,
      previewWarning: Boolean(signedUrlError),
    });
  } catch (error) {
    console.error('Pet photo upload failed.', error);
    if (uploadedPath && admin) {
      try {
        const cleanup = await deletePhotoIfUnreferenced(admin, uploadedPath);
        if (cleanup.error) logCleanupFailure(cleanup.error);
      } catch (cleanupError) {
        logCleanupFailure(cleanupError);
      }
    }
    return Response.json({ error: 'The pet photo could not be saved.' }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    if (!isSameOriginRequest(_request)) {
      return Response.json({ error: 'This request is not allowed.' }, { status: 403 });
    }

    const owner = await requireOwnerContext();
    if (!owner.ok) return owner.response;

    const { id: petId } = await context.params;
    if (!isUuid(petId)) return Response.json({ error: 'Invalid pet ID.' }, { status: 400 });

    const { data: pet, error: petError } = await owner.supabase
      .from('pets')
      .select('id,photo_path')
      .eq('id', petId)
      .eq('owner_id', owner.user.id)
      .maybeSingle();

    if (petError) return Response.json({ error: 'We could not verify this pet.' }, { status: 503 });
    if (!pet) return Response.json({ error: 'Pet not found.' }, { status: 404 });
    if (!pet.photo_path) return Response.json({ photoPath: null, cleanupWarning: false });

    const admin = createPetPhotoAdminClient();
    const { error: pointerError } = await admin.rpc('set_pet_photo_path', {
      p_owner_id: owner.user.id,
      p_pet_id: pet.id,
      p_photo_path: null,
    });

    const { data: currentPet, error: verifyError } = await owner.supabase
      .from('pets')
      .select('photo_path')
      .eq('id', pet.id)
      .eq('owner_id', owner.user.id)
      .maybeSingle();

    if (verifyError || !currentPet) {
      console.error('Pet photo removal could not be verified.', verifyError);
      return Response.json({ error: 'Photo removal could not be confirmed. Refresh before trying again.' }, { status: 503 });
    }
    if (currentPet.photo_path !== null) {
      if (pointerError) console.error('Pet photo pointer update failed.', pointerError);
      return Response.json({ error: 'The photo could not be removed.' }, { status: 502 });
    }
    if (pointerError) console.error('Photo RPC returned an error after the cleared pointer was observed.', pointerError);

    const cleanup = await deletePhotoIfUnreferenced(admin, pet.photo_path);
    if (cleanup.error) logCleanupFailure(cleanup.error);
    const cleanupWarning = !cleanup.deleted;

    return Response.json({
      photoPath: null,
      cleanupWarning,
    });
  } catch (error) {
    console.error('Pet photo removal failed.', error);
    return Response.json({ error: 'The pet photo could not be removed.' }, { status: 500 });
  }
}
