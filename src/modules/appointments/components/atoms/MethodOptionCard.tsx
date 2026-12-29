import { CameraIcon, PhoneCallIcon, VideoIcon } from "@/assets/icons/icons";
import { cn } from "@/lib/utils";
import type {
  InquiryMethodKey,
  MethodOptionCardProps,
} from "@/modules/appointments/types/types";

const METHOD_ICONS: Record<InquiryMethodKey, typeof VideoIcon> = {
  videoCall: VideoIcon,
  phoneCall: PhoneCallIcon,
  inPerson: CameraIcon,
};

export function MethodOptionCard({
  name,
  value,
  label,
  iconKey,
  selected,
  onSelect,
  className,
}: MethodOptionCardProps) {
  const Icon = METHOD_ICONS[iconKey];

  return (
    <label
      className={cn(
        "flex min-h-[111px] w-full cursor-pointer flex-col items-center justify-center gap-3 rounded-lg border-[0.5px] p-4 text-center ds-transition-fast has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:outline-none",
        selected
          ? "border-2 ds-border-gold-dark-hover ds-bg-primary-300 ds-text-blue-dark-hover ds-shadow-sm"
          : "ds-border-primary bg-[#E0E2E7] ds-text-blue-dark-hover hover:ds-bg-primary-200",
        className,
      )}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={selected}
        onChange={onSelect}
        className="sr-only"
      />
      <Icon className="size-7 shrink-0" aria-hidden="true" strokeWidth={1.75} />
      <span className="text-base leading-5 font-medium">{label}</span>
    </label>
  );
}
