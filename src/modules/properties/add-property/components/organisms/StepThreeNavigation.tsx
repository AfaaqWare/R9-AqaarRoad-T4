"use client";

import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { readDraft } from "../../utils/draftStorage";
import { getVideoUrlError } from "../../utils/validateVideoUrl";
import { ADD_PROPERTY_ROUTES, MIN_IMAGES, VIDEO_URL_INPUT_ID } from "../../utils/constants";
import { StepNavigation } from "@/modules/properties/components/molecules/StepNavigation";

export function StepThreeNavigation() {
  const t = useTranslations("addProperty.stepThree.errors");
  const router = useRouter();

  function handleNext() {
    const { imageIds, videoUrl = "" } = readDraft().media;

    if (imageIds.length < MIN_IMAGES) {
      toast.error(t("minPhotos", { min: MIN_IMAGES }));
      return;
    }
    if (getVideoUrlError(videoUrl)) {
      toast.error(t("invalidVideo"));
      document.getElementById(VIDEO_URL_INPUT_ID)?.focus();
      return;
    }

    router.push(ADD_PROPERTY_ROUTES.stepFour);
  }

  return <StepNavigation previousHref={ADD_PROPERTY_ROUTES.stepTwo} onNext={handleNext} />;
}