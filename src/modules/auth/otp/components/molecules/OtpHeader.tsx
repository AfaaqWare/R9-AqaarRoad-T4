import { useTranslations } from "next-intl";
import { Stepper } from "@/modules/auth/otp/components/molecules/Stepper";
import { OtpIcon } from "@/modules/auth/otp/components/atoms/OtpIcon";

type OtpHeaderProps = {
  step: number;
  total: number;
  length: number;
};

export function OtpHeader({ step, total, length }: OtpHeaderProps) {
  const t = useTranslations("auth.otp");

  return (
    <div className="space-y-6">
      <OtpIcon />
      <Stepper current={step} total={total} />
      <p className="text-sm ds-text-secondary-brand">{t("step", { current: step, total })}</p>
      <h1 className="text-3xl font-bold ds-text-primary">{t("title")}</h1>
      <p className="ds-text-secondary">{t("description", { length })}</p>
    </div>
  );
}
