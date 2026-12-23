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

export function updateDraft(update: (draft: AddPropertyDraft) => AddPropertyDraft) {
  sessionStorage.setItem(DRAFT_KEY, JSON.stringify(update(readDraft())));
}

export function clearDraft() {
  sessionStorage.removeItem(DRAFT_KEY);
}