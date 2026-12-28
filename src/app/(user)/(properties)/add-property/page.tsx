import { redirect } from "next/navigation";
import { ADD_PROPERTY_ROUTES } from "@/modules/properties/add-property/utils/constants";

export default function Page() {
  redirect(ADD_PROPERTY_ROUTES.stepOne);
}
