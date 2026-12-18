import type { Metadata } from "next";
import { Cairo, Geist_Mono } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import { DirectionProvider } from "@/shared/components/ui/direction";
import Navbar from "@/modules/guest/components/molecules/Navbar";
import Footer from "@/modules/guest/components/molecules/Footer";
import "./globals.css";
import { getTranslations } from "next-intl/server";
import { defaultSeo } from "@/core/seo/seo.config";
import ReactQueryProvider from "@/providers/ReactQueryProvider";
import { Toaster } from "@/shared/components/ui/sonner";
import SessionProvider from "@/providers/SessionProvider";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin", "latin-ext"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("site.meta");

  return {
    title: {
      template: `%s | ${defaultSeo.siteName}`,
      default: defaultSeo.siteName,
    },
    description: t("description"),
  };
}

// The locale is read from a cookie so a single URL can be served in Arabic or
// English. Allow the root layout to block prerendering to resolve it.
export const instant = false;

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const locale = await getLocale();
  const messages = await getMessages();
  const direction = locale === "ar" ? "rtl" : "ltr";

  return (
    <html
      lang={locale}
      dir={direction}
      className={`${cairo.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <SessionProvider>
            <ReactQueryProvider>
              <Navbar />
              <DirectionProvider direction={direction}>{children}</DirectionProvider>
              <Footer />
              <Toaster />
            </ReactQueryProvider>
          </SessionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
