"use client";

import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "@/lib/firebase/client";
import { useTranslations } from "next-intl";

export function GoogleLoginButton() {
  const t = useTranslations("auth.login");

  const handleGoogleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();

      await signInWithPopup(auth, provider);

      window.location.href = "/";
    } catch (error) {
      console.error("Google login failed:", error);
    }
  };

  return (
    <button
      type="button"
      onClick={handleGoogleLogin}
      className="bg-secondary text-secondary-foreground border-border hover:bg-secondary-hover focus-visible:ring-ring flex min-h-12 w-full items-center justify-center gap-3 rounded-lg border px-4 py-3 text-sm font-bold transition-colors focus-visible:ring-2 focus-visible:outline-none"
    >
      <svg
        aria-hidden="true"
        className="size-5"
        viewBox="0 0 48 48"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fill="#4285F4"
          d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11c-.5 2.5-1.9 4.7-4.1 6.1v5.1h6.6c3.9-3.6 6.1-8.8 6.1-14.9Z"
        />
        <path
          fill="#34A853"
          d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.6-5.1c-1.8 1.2-4.1 1.9-6.9 1.9-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20 20 0 0 0 24 44Z"
        />
        <path
          fill="#FBBC05"
          d="M12.6 27.6a12 12 0 0 1 0-7.2v-5.3H5.8a20 20 0 0 0 0 17.8l6.8-5.3Z"
        />
        <path
          fill="#EA4335"
          d="M24 12c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 6 29.5 4 24 4A20 20 0 0 0 5.8 15.1l6.8 5.3C14.2 15.6 18.7 12 24 12Z"
        />
      </svg>
      <span>{t("googleButton")}</span>
    </button>
  );
}
