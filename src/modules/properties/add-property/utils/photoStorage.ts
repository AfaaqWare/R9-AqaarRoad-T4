import { createStore, delMany, getMany, keys, setMany, type UseStore } from "idb-keyval";

let store: UseStore | undefined;
const getStore = () => (store ??= createStore("aqar-road", "add-property-photos"));

export const savePhotos = (entries: [string, File][]) => setMany(entries, getStore());
export const loadPhotos = (ids: string[]) => getMany<File | undefined>(ids, getStore());
export const deletePhotos = (ids: string[]) => delMany(ids, getStore());

export async function deleteOrphanPhotos(keepIds: string[]) {
  const stored = (await keys(getStore())) as string[];
  const orphans = stored.filter((id) => !keepIds.includes(id));
  if (orphans.length) await delMany(orphans, getStore());
}

export async function clearPhotos() {
  await deleteOrphanPhotos([]);
}