import Image from "next/image";
import Logo from "@/assets/images/logo1.png";
import { useTranslations } from "next-intl";

function NavLogo() {
  const t = useTranslations("guest.navbar");

  return (
    <div className="flex items-center gap-1 md:gap-2 lg:gap-4 pl-6 xl:min-w-sm">
      <Image src={Logo} alt="" className="h-auto w-[47px]" />
      <h1 className=" text-sm sm:text-2xl font-bold">{t("brandName")}</h1>
    </div>
  );
}

export default NavLogo;
