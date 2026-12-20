import Link from "next/link"
import { useTranslations } from "next-intl";
function BackToLogin () {
    const t = useTranslations("auth.forgotPassword")
    return (
        <div className="flex items-center justify-center mt-10 mb-10">
            <Link href="/login" className="ds-text-gold-normal text-[16px] font-semibold"> {t("actions.backToLogin")}</Link>
        </div>
    )
}
export default BackToLogin
