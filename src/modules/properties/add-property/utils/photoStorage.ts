
import { createStore, delMany, getMany, keys, setMany, type UseStore } from "idb-keyval";

const DRAFT_TTL_MS = 24 * 60 * 60 * 1000;

let store: UseStore | undefined;
const getStore = () => (store ??= createStore("aqar-road", "add-property-photos"));

const photoKey = (draftId: string, photoId: string) => `${draftId}/${photoId}`;
const draftIdOf = (key: string) => key.split("/")[0];
const draftCreatedAt = (draftId: string) => Number(draftId.split("-")[0]);

export function savePhotos(draftId: string, entries: [string, File][]) {
  return setMany(entries.map(([id, file]) => [photoKey(draftId, id), file]), getStore());
}

export function loadPhotos(draftId: string, ids: string[]) {
  return getMany<File | undefined>(ids.map((id) => photoKey(draftId, id)), getStore());
}

export function deletePhotos(draftId: string, ids: string[]) {
  return delMany(ids.map((id) => photoKey(draftId, id)), getStore());
}

export async function cleanupPhotos(draftId: string, keepIds: string[]) {
  const keep = new Set(keepIds.map((id) => photoKey(draftId, id)));
  const now = Date.now();
  const storedKeys = (await keys(getStore())) as string[];

  const stale = storedKeys.filter((key) => {
    const owner = draftIdOf(key);
    if (owner === draftId) return !keep.has(key);
    return !(now - draftCreatedAt(owner) <= DRAFT_TTL_MS);
  });

  if (stale.length) await delMany(stale, getStore());
}

export async function clearDraftPhotos(draftId: string) {
  const storedKeys = (await keys(getStore())) as string[];
  const own = storedKeys.filter((key) => draftIdOf(key) === draftId);
  if (own.length) await delMany(own, getStore());
}