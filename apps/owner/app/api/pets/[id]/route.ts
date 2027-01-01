import {
  createPetPhotoAdminClient,
  deletePhotoIfUnreferenced,
  isSameOriginRequest,
  isUuid,
  requireOwnerContext,
} from '../../../../lib/pet-photo-server';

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

    const { data: deletedPet, error: deleteError } = await owner.supabase
      .from('pets')
      .delete()
      .eq('id', pet.id)
      .eq('owner_id', owner.user.id)
      .select('id')
      .maybeSingle();

    if (deleteError) return Response.json({ error: 'The pet could not be deleted.' }, { status: 500 });
    if (!deletedPet) return Response.json({ error: 'Pet not found.' }, { status: 404 });

    let cleanupWarning = false;
    if (pet.photo_path) {
      try {
        const admin = createPetPhotoAdminClient();
        const cleanup = await deletePhotoIfUnreferenced(admin, pet.photo_path);
        cleanupWarning = !cleanup.deleted;
        if (cleanup.error) console.error('Deleted pet photo cleanup failed.', cleanup.error);
      } catch (error) {
        cleanupWarning = true;
        console.error('Deleted pet photo cleanup could not start.', error);
      }
    }

    return Response.json({ deleted: true, cleanupWarning });
  } catch (error) {
    console.error('Pet deletion failed.', error);
    return Response.json({ error: 'The pet could not be deleted.' }, { status: 500 });
  }
}
