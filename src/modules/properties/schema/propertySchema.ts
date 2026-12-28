import * as yup from "yup";
import type {
  AddPropertyStep1FormValues,
  PropertyCategory,
} from "@/modules/properties/types/types";
import type { ListingPurpose } from "@/shared/types/properties.type";

/** Creates the Yup validation schema for Add Property Step 1 returning translation keys. */
export function createAddPropertyStep1Schema(): yup.ObjectSchema<AddPropertyStep1FormValues> {
  return yup.object({
    purpose: yup
      .mixed<ListingPurpose | "">()
      .oneOf(["Sale", "Rent"], "purposeRequired")
      .required("purposeRequired"),
    category: yup
      .mixed<PropertyCategory | "">()
      .oneOf(["properties", "projects"], "categoryRequired")
      .required("categoryRequired"),
    propertyTypeId: yup.string().trim().required("propertyTypeRequired"),
  });
}
