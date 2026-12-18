
import { GoogleLoginButton } from "@/modules/auth/components/atoms/GoogleLoginButton";
import { XLoginButton } from "@/modules/auth/components/atoms/XLoginButton";

export default function Page() {
  return (
    <div className="flex flex-col items-center gap-4">
      <div>login form</div>
      <GoogleLoginButton />
      <XLoginButton />
    </div>
  );
}
