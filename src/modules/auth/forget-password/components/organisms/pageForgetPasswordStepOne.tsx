"use client"
import { useState } from "react";
import { useForgetPassword } from "@/modules/auth/hooks/useForgetPassword";
import { Title } from "@/shared/components/atoms/Title"
import LockIcon from "../atoms/lockikon"
import StepProgress from "../molecules/authStepProgress"
import { useTranslations } from "next-intl";
import { Text } from "@/shared/components/atoms/Text";
import InputForm from "@/shared/components/atoms/inputForm";
import BackToLogin from "../atoms/backToLogin";
function PageForgetPasswordStepOne () {
     const t = useTranslations("auth.forgotPassword")
     const [email, setEmail] = useState<string>("");
     const [password, setPassword] = useState<number>(0);
    const {mutate,isPending} = useForgetPassword();
    const [feedback, setFeedback] = useState<{type:"success" | "error" ; text: string} | null>(null);
    const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  setFeedback(null);
  mutate(
    { email },
    {
      onSuccess: (data) => {
        setFeedback({ type: "success", text: data?.message || t("feedback.defaultSuccess") });
      },
      onError: (err) => {
        setFeedback({
          type: "error",
          text: err instanceof Error ? err.message : t("feedback.defaultError"),
        });
      },
    }
  );
};
    return (
        <section>
            <LockIcon/>
            <StepProgress/>
            <div className="flex flex-col items-center gap-5 mt-10">
                <Title as="h1" className="md:text-[32px] text-lg">{t("title")}</Title>
                <Text>{t("description")} </Text>
                <form className="flex flex-col items-center gap-4 mt-10" onSubmit={handleSubmit}>
                <InputForm type="email" placeholder={t("fields.email.placeholder")} label={t("fields.email.label")}
                onChange={(e) => setEmail(e.target.value)}
                />
                <InputForm type="text" placeholder={t("fields.phone.placeholder")}label={t("fields.phone.label")} 
                onChange={(e) => setPassword(parseInt(e.target.value))}
                 />
                <button type="submit" className="md:w-[520px] md:h-[58px] w-[340px] h-[50] text-white rounded-[16px] mt-5 bg-secondary-hover"
                disabled={isPending}
                >{t("actions.sendCode")}</button>
                </form>
                {feedback && (
                    <p className={feedback.type === "error" ? "text-red-500 text-sm" : "text-green-600 text-sm"}>
                    {feedback.text}
                    </p>
                )}
                </div>
                <BackToLogin/>
        </section>
    )
}
export default PageForgetPasswordStepOne