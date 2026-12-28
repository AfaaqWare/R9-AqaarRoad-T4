import Image from "next/image";
import privacyHeroImage from "@/assets/images/privacy-hero-image.webp";
import { cn } from "@/lib/utils";
import { Text } from "@/shared/components/atoms/Text";
import { Title } from "@/shared/components/atoms/Title";
import { Badge } from "@/shared/components/ui/badge";
import type { PageHeroSectionProps } from "@/shared/types/types";

// Shared hero banner section used across informational and multi-step pages.
export function PageHeroSection({
  title,
  subtitle,
  badge,
  lastUpdated,
  image = privacyHeroImage,
  className,
}: PageHeroSectionProps) {
  return (
    <section
      aria-labelledby="page-hero-heading"
      className={cn("relative overflow-hidden px-4 py-20", className)}
    >
      <Image
        src={image}
        alt=""
        fill
        preload
        sizes="100vw"
        className="object-cover object-center"
      />
      <div aria-hidden="true" className="absolute inset-0 z-0 bg-black/60" />
      <div className="relative z-10 mx-auto flex flex-col items-center gap-6 text-center">
        {badge && (
          <Badge
            size="lg"
            className="ds-bg-stats-gold-glass ds-text-gold-solid ds-border-gold-normal h-auto rounded-2xl border-2 p-4 text-ds-gold-solid"
          >
            {badge}
          </Badge>
        )}
        <Title as="h1" id="page-hero-heading" size="xl" className="text-white">
          {title}
        </Title>
        <Text size="xl" className="mt-3 max-w-2xl text-white">
          {subtitle}
        </Text>
        {lastUpdated && (
          <Text as="span" size="xl" className="ds-text-gold-solid mt-5 text-ds-gold-solid">
            {lastUpdated}
          </Text>
        )}
      </div>
    </section>
  );
}
