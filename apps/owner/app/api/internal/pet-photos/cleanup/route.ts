import { timingSafeEqual } from 'node:crypto';
import {
  createPetPhotoAdminClient,
  deletePhotoIfUnreferenced,
  PET_PHOTO_BUCKET,
} from '../../../../../lib/pet-photo-server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const PAGE_SIZE = 100;
const MAX_LIST_PAGES = 100;
const MAX_FILE_ENTRIES = PAGE_SIZE * MAX_LIST_PAGES;
const MAX_OBJECTS_PER_RUN = 250;
const MINIMUM_AGE_MS = 24 * 60 * 60 * 1000;

type ListedObject = {
  name: string;
  id: string | null;
  created_at?: string | null;
};

type ListingState = {
  pages: number;
  fileEntries: number;
  truncated: boolean;
};

function isAuthorized(request: Request, secret: string) {
  const authorization = request.headers.get('authorization');
  if (!authorization) return false;

  const supplied = Buffer.from(authorization);
  const expected = Buffer.from(`Bearer ${secret}`);
  return supplied.length === expected.length && timingSafeEqual(supplied, expected);
}

async function collectOldObjects(
  admin: ReturnType<typeof createPetPhotoAdminClient>,
  prefix: string,
  cutoff: number,
  state: ListingState,
  candidates: string[],
): Promise<void> {
  let offset = 0;

  while (state.pages < MAX_LIST_PAGES && state.fileEntries < MAX_FILE_ENTRIES) {
    const { data, error } = await admin.storage.from(PET_PHOTO_BUCKET).list(prefix, {
      limit: PAGE_SIZE,
      offset,
      sortBy: { column: 'created_at', order: 'asc' },
    });

    if (error) throw error;
    state.pages += 1;
    const entries = (data ?? []) as ListedObject[];

    for (const entry of entries) {
      const path = prefix ? `${prefix}/${entry.name}` : entry.name;
      if (entry.id === null) {
        await collectOldObjects(admin, path, cutoff, state, candidates);
      } else {
        state.fileEntries += 1;
        const createdAt = entry.created_at ? Date.parse(entry.created_at) : Number.NaN;
        if (Number.isFinite(createdAt) && createdAt <= cutoff) candidates.push(path);
        if (state.fileEntries >= MAX_FILE_ENTRIES) break;
      }
    }

    if (state.pages >= MAX_LIST_PAGES || state.fileEntries >= MAX_FILE_ENTRIES) {
      state.truncated = true;
      return;
    }
    if (entries.length < PAGE_SIZE) return;
    offset += PAGE_SIZE;
  }

  state.truncated = true;
}

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    return Response.json({ error: 'Cleanup authorization is not configured.' }, { status: 503 });
  }
  if (!isAuthorized(request, secret)) {
    return Response.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  try {
    const admin = createPetPhotoAdminClient();
    const candidates: string[] = [];
    const state: ListingState = { pages: 0, fileEntries: 0, truncated: false };
    await collectOldObjects(admin, '', Date.now() - MINIMUM_AGE_MS, state, candidates);

    let deleted = 0;
    let referenced = 0;
    let considered = 0;

    for (const path of candidates) {
      if (considered >= MAX_OBJECTS_PER_RUN) {
        state.truncated = true;
        break;
      }

      const cleanup = await deletePhotoIfUnreferenced(admin, path);
      if (cleanup.error) {
        console.error('Pet photo orphan cleanup stopped after a reference-check or storage error.', cleanup.error);
        return Response.json(
          { error: 'Cleanup stopped safely because a reference or storage check failed.', deleted, considered },
          { status: 503 },
        );
      }

      considered += 1;
      if (cleanup.deleted) deleted += 1;
      else if (cleanup.referenced) referenced += 1;
    }

    return Response.json({
      deleted,
      referenced,
      considered,
      scanned: state.fileEntries,
      pages: state.pages,
      truncated: state.truncated,
    });
  } catch (error) {
    console.error('Pet photo cleanup listing failed; no objects were deleted.', error);
    return Response.json({ error: 'Cleanup could not safely list the bucket.' }, { status: 503 });
  }
}
