
import { GoogleLoginButton } from "@/modules/auth/components/atoms/GoogleLoginButton";
import { XLoginButton } from "@/modules/auth/components/atoms/XLoginButton";
import { LoginForm } from "@/modules/auth/login/components/organisms/LoginForm";

export default function Page() {
  return (
    <div className="flex flex-col items-center gap-4">
      <LoginForm />
      <GoogleLoginButton />
      <XLoginButton />
    </div>
  );
}
