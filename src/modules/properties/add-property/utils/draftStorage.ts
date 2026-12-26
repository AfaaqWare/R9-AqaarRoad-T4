import type { AddPropertyDraft } from "@/modules/properties/types/addProperty.types";


const DRAFT_KEY = "add-property-draft";
const EMPTY_DRAFT: AddPropertyDraft = { details: {}, media: { imageIds: [] } };

export function readDraft(): AddPropertyDraft {
  if (typeof window === "undefined") return EMPTY_DRAFT;
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY);
    return raw ? { ...EMPTY_DRAFT, ...JSON.parse(raw) } : EMPTY_DRAFT;
  } catch {
    return EMPTY_DRAFT;
  }
}


const listeners = new Set<() => void>();

export function subscribeDraft(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function notify() {
  listeners.forEach((listener) => listener());
}

export function updateDraft(update: (draft: AddPropertyDraft) => AddPropertyDraft) {
  sessionStorage.setItem(DRAFT_KEY, JSON.stringify(update(readDraft())));
  notify();
}

export function clearDraft() {
  sessionStorage.removeItem(DRAFT_KEY);
  notify();
}

export function getOrCreateDraftId(): string {
  const { draftId } = readDraft();
  if (draftId) return draftId;

  const newDraftId = `${Date.now()}-${crypto.randomUUID()}`;
  updateDraft((draft) => ({ ...draft, draftId: newDraftId }));
  return newDraftId;
}