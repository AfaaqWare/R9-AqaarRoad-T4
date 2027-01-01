import type { UserProfileDto } from "@/shared/types/types";
import type { UserProfileSummary } from "@/shared/types/types";

export const EMPTY_USER_PROFILE: UserProfileSummary = {
  name: "",
  initial: "",
  verifiedLabel: "",
  avatarUrl: "",
};
const ALLOWED_IMAGE_HOSTS = new Set(["res.cloudinary.com"]);

export function resolveAvatarUrl(storageKey: string | null | undefined): string | undefined {
  if (!storageKey) return undefined;
  try {
    const url = new URL(storageKey);
    return url.protocol === "https:" && ALLOWED_IMAGE_HOSTS.has(url.hostname)
      ? url.toString()
      : undefined;
  } catch {
    return undefined;
  }
}

export function mapProfileDtoToSummary(
  profile: UserProfileDto | undefined,
  fallback: UserProfileSummary = EMPTY_USER_PROFILE
): UserProfileSummary {
  if (!profile) return fallback;

  const fullName = [profile.firstName, profile.lastName].filter(Boolean).join(" ").trim();
  const name = fullName || profile.userName || fallback.name;
  const initial = (name[0] ?? fallback.initial).toUpperCase();

  return {
    name,
    initial,
    verifiedLabel: fallback.verifiedLabel,
    avatarUrl: resolveAvatarUrl(profile.profileImageUrl ?? profile.profileImageStorageKey) || "",
  };
}
