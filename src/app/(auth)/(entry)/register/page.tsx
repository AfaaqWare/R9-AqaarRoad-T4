import type { Metadata } from "next";
import { getPageSeo } from "@/core/seo/getPageSeo";
import { RegisterForm } from "@/modules/auth/register/components/organisms/RegisterForm";

export async function generateMetadata(): Promise<Metadata> {
  return getPageSeo("auth.register");
}

export default function RegisterPage() {
  return (
    <>
      <RegisterForm />
    </>
  );
}
