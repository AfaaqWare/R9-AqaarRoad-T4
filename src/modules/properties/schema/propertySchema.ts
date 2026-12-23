import * as yup from "yup";
import { PROPERTY_TYPES } from "@/modules/properties/add-property/utils/data";
import type {
  AddPropertyStep1FormValues,
  AddPropertyStep1ValidationTranslator,
  ListingPurpose,
  PropertyCategory,
} from "@/modules/properties/types/types";

/** Creates the Yup validation schema for Add Property Step 1 returning translation keys. */
export function createAddPropertyStep1Schema(
  t: AddPropertyStep1ValidationTranslator = (key) => key,
): yup.ObjectSchema<AddPropertyStep1FormValues> {
  return yup.object({
    purpose: yup
      .mixed<ListingPurpose | "">()
      .oneOf(["Sale", "Rent"], t("purposeRequired"))
      .required(t("purposeRequired")),
    category: yup
      .mixed<PropertyCategory | "">()
      .oneOf(["properties", "projects"], t("categoryRequired"))
      .required(t("categoryRequired")),
    propertyTypeId: yup
      .string()
      .trim()
      .required(t("propertyTypeRequired"))
      .test("matches-category", t("propertyTypeRequired"), function (value) {
        const selectedCategory = this.parent.category as PropertyCategory | "";
        if (!selectedCategory || !value) return false;
        return PROPERTY_TYPES.some(
          (item) => item.id === value && item.category === selectedCategory,
        );
      }),
  });
}
