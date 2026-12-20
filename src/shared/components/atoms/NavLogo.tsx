import Image from "next/image";
import Logo from "@/assets/images/logo1.png";
import { useTranslations } from "next-intl";

function NavLogo() {
  const t = useTranslations("guest.navbar");

  return (
    <div className="flex items-center gap-1 pl-6 md:gap-2 lg:gap-4 xl:min-w-sm">
      <Image src={Logo} alt="" className="h-auto w-[47]" />
      <h1 className="text-sm font-bold sm:text-2xl">{t("brandName")}</h1>
    </div>
  );
}

export default NavLogo;
