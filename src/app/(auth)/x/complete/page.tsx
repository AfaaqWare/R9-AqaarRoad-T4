
"use client";

import { useEffect, useRef, useState } from "react";
import { signInWithCustomToken } from "firebase/auth";
import { auth } from "@/lib/firebase/client";
import { useRouter } from "next/navigation";

export default function XAuthCompletePage() {
  const router = useRouter();
  const started = useRef(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    async function completeLogin() {
      try {
        const response = await fetch("/api/auth/x/complete", {
          method: "POST",
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Failed to retrieve authentication token");
        }

        const { token } = await response.json();

        await signInWithCustomToken(auth, token);

        router.replace("/");
      } catch (err) {
        console.error("X login completion failed:", err);
        setError("فشل تسجيل الدخول باستخدام X");
      }
    }

    completeLogin();
  }, [router]);

  return (
    <main className="flex min-h-screen items-center justify-center">
      {error ? (
        <p className="text-red-500">{error}</p>
      ) : (
        <p>جاري إتمام تسجيل الدخول...</p>
      )}
    </main>
  );
}
