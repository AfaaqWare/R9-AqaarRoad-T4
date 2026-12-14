import { useTranslations } from "next-intl";
import { Title } from "@/shared/components/atoms/Title";
import { Text } from "@/shared/components/atoms/Text";
import LockIcon from "@/modules/auth/components/atoms/lockIcon";
import StepProgress from "@/modules/auth/components/molecules/authStepProgress";
import BackToLogin from "@/modules/auth/components/atoms/backToLogin";
import ForgotPasswordEmailForm from "@/modules/auth/forget-password/components/molecules/ForgetPasswordEmailForm";

export default function PageForgetPasswordStepOne() {
  const t = useTranslations("auth.forgotPassword");

  return (
    <section>
      <LockIcon />
      <StepProgress />
      <div className="flex flex-col items-center gap-5 mt-10">
        <Title as="h1" className="md:text-[32px] text-lg">{t("title")}</Title>
        <Text tone="title">{t("description")}</Text>
        <ForgotPasswordEmailForm />
        <BackToLogin />
      </div>
    </section>
  );
}
