import { Suspense } from "react";
import { VerifyOtpForm } from "@/modules/auth/components/organisms/verify-otp-form";

export default function VerifyPage() {
  return (
    <main className="grid min-h-screen place-items-center ds-bg p-4">
      <Suspense>
        <VerifyOtpForm />
      </Suspense>
    </main>
  );
}