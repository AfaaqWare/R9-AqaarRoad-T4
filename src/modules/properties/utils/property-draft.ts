import type { PropertyDraft } from "@/modules/properties/types/addProperty.types";

const KEY = "property-draft";

export function loadDraft(): PropertyDraft {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? "{}");
  } catch {
    return {};
  }
}

export function saveDraft(values: PropertyDraft) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify({ ...loadDraft(), ...values }));
  } catch {
  }
}

export function clearDraft() {
  try {
    sessionStorage.removeItem(KEY);
  } catch {
  }
}