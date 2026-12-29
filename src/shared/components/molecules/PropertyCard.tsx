import NextImage from "next/image";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { BadgeCheckIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Icon } from "@/shared/components/atoms/Icon";
import { Title } from "@/shared/components/atoms/Title";
import { Text } from "@/shared/components/atoms/Text";
import { List } from "@/shared/components/atoms/List";
import { HeartIcon, MapPinIcon } from "@/assets/icons/icons";
import { formatNumber } from "@/shared/utils/format";
import { PROPERTY_SPECS } from "@/shared/utils/data";
import { PropertySpec } from "./PropertySpec";
import { PropertyCardProps } from "@/shared/types/types";

const DEFAULT_IMAGE_SIZES =
  "(min-width: 1024px) 394px, (min-width: 640px) 50vw, 100vw";

function PropertyCard({
  property,
  href,
  onFavoriteToggle,
  imageSizes = DEFAULT_IMAGE_SIZES,
  className,
  ...props
}: PropertyCardProps) {
  const t = useTranslations("properties.propertyCard");
  const locale = useLocale();

  const {
    id,
    title,
    price,
    currency,
    areaSize,
    bedroomsCount,
    bathroomsCount,
    primaryImage,
    purpose,
    state,
    isFavorited = false,
    isVerified = false,
  } = property;

  const specValues = {
    bathrooms: bathroomsCount,
    bedrooms: bedroomsCount,
    area: formatNumber(areaSize, locale),
  };

  const normalizedPurpose = purpose?.toLowerCase();
  const purposeLabel =
    normalizedPurpose === "rent" || normalizedPurpose === "sale"
      ? t(`purpose.${normalizedPurpose}`)
      : purpose;

  const formattedPrice = new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(price);

  return (
    <Card
      variant="property"
      className={cn("relative h-full", className)}
      {...props}
    >
      <div className="relative h-64 shrink-0 overflow-hidden rounded-(--radius-card)">
        {primaryImage && (
          <NextImage
            src={primaryImage}
            alt=""
            fill
            sizes={imageSizes}
            className="object-cover"
          />
        )}

        <div className="absolute inset-x-2 top-2.5 flex items-start justify-between">
          {onFavoriteToggle && (
            <Button
              variant="icon-soft"
              size="icon-xl"
              aria-label={t("favorite", { title })}
              aria-pressed={isFavorited}
              onClick={() => onFavoriteToggle(id)}
              className={cn(
                "relative z-10 bg-white/5 backdrop-blur-[2px] hover:bg-white/30",
                isFavorited
                  ? "text-destructive hover:text-secondary"
                  : "text-secondary hover:text-destructive",
              )}
            >
              <HeartIcon
                aria-hidden="true"
                fill={isFavorited ? "currentColor" : "none"}
                className={cn(isFavorited && "[&_path]:fill-current")}
              />
            </Button>
          )}

          <div className="ms-auto flex items-center gap-2">
            {purposeLabel && (
              <Badge variant="gold" size="md">
                <span>{purposeLabel}</span>
              </Badge>
            )}

            {isVerified && (
              <Badge className="gap-1 rounded-full bg-(--color-done) px-3 py-1 text-white ds-shadow-verified-badge">
                <BadgeCheckIcon aria-hidden="true" />
                {t("verified")}
              </Badge>
            )}
          </div>
        </div>

        <Badge variant="price" size="md" className="absolute inset-s-2 bottom-2">
          {formattedPrice}
        </Badge>
      </div>

      <CardContent className="mt-(--space-md) flex flex-col gap-(--space-md) p-(--space-lg) px-(--space-md)">
        <Title as="h2" size="sm" className="line-clamp-1">
          <Link
            href={href}
            className="outline-none after:absolute after:inset-0 after:rounded-(--radius-card) focus-visible:after:ring-3 focus-visible:after:ring-ring/50"
          >
            {title}
          </Link>
        </Title>

        <Text
          size="md"
          weight="semibold"
          className="flex items-center gap-(--space-xs)"
        >
          <Icon icon={MapPinIcon} size="md" />
          {state}
        </Text>

        <List
          items={PROPERTY_SPECS}
          getKey={(spec) => spec.id}
          renderItem={({ id, icon, valueKey }) => (
            <PropertySpec
              icon={icon}
              label={t(id, { [valueKey]: specValues[id] })}
            />
          )}
          aria-label={t("specsLabel")}
          className="flex flex-wrap items-center gap-3"
        />
      </CardContent>
    </Card>
  );
}

export { PropertyCard };