"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { LogOut, UserRound } from "lucide-react";
import { toast } from "sonner";
import { useLogout } from "@/modules/auth/logout/hooks/useLogout";
import {
  clearAuthSession,
  getRefreshToken,
} from "@/modules/auth/login/utils/authSession";
import { Button } from "@/shared/components/ui/button";

const accountLinks = [
  { href: "/profile", key: "profile" },
  { href: "/favorites", key: "favorites" },
  { href: "/notifications", key: "notifications" },
] as const;

function Login({ isAuthenticated }: { isAuthenticated: boolean }) {
  const t = useTranslations("guest.navbar");
  const router = useRouter();
  const { mutate: logout, isPending: isLoggingOut } = useLogout();
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleLogout = () => {
    const refreshToken = getRefreshToken() ?? "";

    logout(
      { refreshToken },
      {
        onSettled: () => {
          clearAuthSession();
          setIsOpen(false);
          toast.success(t("logoutSuccess"));
          window.setTimeout(() => router.refresh(), 400);
        },
      },
    );
  };

  const handleMenuKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    const items = Array.from(
      event.currentTarget.querySelectorAll<HTMLElement>('[role="menuitem"]'),
    );
    const currentIndex = items.indexOf(document.activeElement as HTMLElement);
    const nextIndex =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? items.length - 1
          : (currentIndex + (event.key === "ArrowDown" ? 1 : -1) + items.length) %
            items.length;
    event.preventDefault();
    items[nextIndex]?.focus();
  };

  return (
    <div ref={rootRef} className="relative flex items-center gap-2">
      {isAuthenticated ? (
        <>
          <button
            ref={triggerRef}
            type="button"
            aria-label={t("accountMenu")}
            aria-haspopup="menu"
            aria-expanded={isOpen}
            aria-controls="account-menu"
            onClick={() => setIsOpen((open) => !open)}
            className="inline-flex size-9 items-center justify-center rounded-full text-(--color-text-title) transition-colors hover:bg-(--color-bg-secondary) focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            <UserRound className="size-5" aria-hidden="true" />
          </button>
          {isOpen && (
            <div
              id="account-menu"
              role="menu"
              aria-label={t("accountMenu")}
              onKeyDown={handleMenuKeyDown}
              className="absolute end-0 top-full z-50 mt-2 min-w-48 rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-lg"
            >
              {accountLinks.map(({ href, key }) => (
                <Link
                  key={href}
                  href={href}
                  role="menuitem"
                  onClick={() => setIsOpen(false)}
                  className="block rounded-md px-3 py-2 text-sm outline-none hover:bg-accent focus-visible:bg-accent"
                >
                  {t(key)}
                </Link>
              ))}
              <div role="separator" className="my-1 h-px bg-border" />
              <button
                type="button"
                role="menuitem"
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-start text-sm text-destructive outline-none hover:bg-destructive/10 focus-visible:bg-destructive/10"
              >
                <LogOut className="size-4" aria-hidden="true" />
                {t("logout")}
              </button>
            </div>
          )}
        </>
      ) : (
        <Link
          href="/login"
          className="inline-flex h-8 items-center justify-center rounded-lg border border-transparent bg-white px-2.5 text-[12px] font-medium whitespace-nowrap text-foreground transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:outline-none md:text-[14px]"
        >
          {t("login")}
        </Link>
      )}
      <Button className="hidden bg-[#B9A666] px-4 py-2 text-[12px] text-[#EBEBEB] sm:inline-flex md:text-[14px]">
        {t("addProperty")}
      </Button>
    </div>
  );
}

export default Login;
