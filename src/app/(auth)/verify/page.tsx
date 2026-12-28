import { Suspense } from "react";
import { VerifyOtpForm } from "@/modules/auth/otp/components/organisms/VerifyOtpForm";

export default function VerifyPage() {
  return (
    <main className="grid min-h-screen place-items-center ds-bg p-4">
      <Suspense>
        <VerifyOtpForm />
      </Suspense>
    </main>
  );
}