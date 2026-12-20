import { useTranslations } from "next-intl";
import { Text } from "@/shared/components/atoms/Text";
import { ForgetPasswordStepData } from "@/modules/auth/utils/data";
import { ForgetPasswordStep } from "../../types/forgetpassword";
import { cn } from "@/lib/utils";

interface StepProgressProps {
  currentStep?: ForgetPasswordStep;
}

function StepProgress({ currentStep = 1 }: StepProgressProps) {
  const t = useTranslations("auth.forgotPassword");

  const activeItem =
    ForgetPasswordStepData.find((item) => item.step === currentStep) ??
    ForgetPasswordStepData[0];

  return (
    <div className="flex flex-col items-center gap-3 mt-10">
      {/* الدواير والخطوط */}
      <div className="flex items-center gap-2">
        {ForgetPasswordStepData.map((item, index) => {
          const isCompletedOrCurrent = item.step <= currentStep;
          const isLineActive = item.step < currentStep;

          return (
            <div key={item.id} className="flex items-center gap-2">
              <span
                className={cn(
                  
                  "size-10 rounded-full transition-colors",
                  isCompletedOrCurrent ? "ds-bg-blue-dark" : "ds-bg-primary-200"
                )}
              />
              {index < ForgetPasswordStepData.length - 1 && (
                <span
                  className={cn(
                    "h-[2px] w-14 transition-colors",
                    isLineActive ? "ds-bg-blue-dark" : "ds-bg-primary-200"
                  )}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* نص الخطوة من ملف الترجمة */}
      <Text className=" text-[16px] font-semibold ds-text-gold-normal! mt-6">
        {t(activeItem.labelKey)}
      </Text>
    </div>
  );
}

export default StepProgress;