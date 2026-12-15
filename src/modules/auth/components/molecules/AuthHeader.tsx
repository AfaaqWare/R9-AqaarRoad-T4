"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { CloseIcon } from "@/assets/icons/icons";
import { cn } from "@/lib/utils";
export function AuthHeader() {
  const pathname = usePathname();
  const t = useTranslations("auth");
  const isRegister = pathname.includes("/register");

  const title = isRegister ? t("register.title") : t("login.title");
  const subtitle = isRegister ? t("register.subtitle") : t("login.subtitle");

  return (
    <header className="w-full">
      <div className="mx-auto max-w-xl pt-2 text-center sm:pt-4">
        <h1 className="font-heading ds-text-secondary-brand text-lg font-extrabold sm:text-xl">
          {title}
        </h1>
        <p className="ds-text-secondary mt-1.5 text-xs leading-relaxed font-medium sm:text-sm">
          {subtitle}
        </p>
      </div>

      <div className="mt-3 flex items-center justify-between sm:mt-4">
        <Link
          href="/"
          className="focus-visible:ring-ring inline-flex items-center gap-2 rounded-lg focus-visible:ring-2 focus-visible:outline-none"
        >
          <span className="ds-bg-secondary align-center flex size-7 h-6 w-6 items-center justify-center rounded-md p-1">
            <div className="ds-bg-primary-300 h-2.5 w-2.5 rounded-xl"></div>
          </span>
          <span className="font-heading ds-text-secondary-brand text-sm font-extrabold">
            {t("brandName")}
          </span>
        </Link>

        <Link
          href="/"
          aria-label={t("closeLabel")}
          className="ds-text-secondary-brand hover:bg-accent ds-transition-fast focus-visible:ring-ring flex size-8 items-center justify-center rounded-full focus-visible:ring-2 focus-visible:outline-none"
        >
          <CloseIcon className="size-4" strokeWidth={2} />
        </Link>
      </div>

      <nav aria-label={t("tabs.ariaLabel")} className="mt-6 mb-8 flex justify-center sm:mt-8">
        <div className="ds-bg-primary-300 ds-border-muted ds-shadow-md grid w-full max-w-lg grid-cols-2 items-center rounded-md border p-1">
          <Link
            href="/register"
            aria-current={isRegister ? "page" : undefined}
            className={cn(
              "ds-transition-fast flex h-11 items-center justify-center rounded-md text-xs font-extrabold sm:text-sm",
              isRegister
                ? "ds-bg-secondary text-secondary-foreground ds-shadow-sm"
                : "ds-text-primary-brand hover:bg-accent"
            )}
          >
            {t("tabs.register")}
          </Link>

          <Link
            href="/login"
            aria-current={!isRegister ? "page" : undefined}
            className={cn(
              "ds-transition-fast flex h-11 items-center justify-center rounded-md text-xs font-extrabold sm:text-sm",
              !isRegister
                ? "ds-bg-secondary text-secondary-foreground ds-shadow-sm"
                : "ds-text-primary-brand hover:bg-accent"
            )}
          >
            {t("tabs.login")}
          </Link>
        </div>
      </nav>
    </header>
  );
}
