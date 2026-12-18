import NavData from "@/shared/utils/data";
import { useTranslations } from "next-intl";

function NavContent() {
  const t = useTranslations("guest.navbar");

  return (
    <nav className="flex-1">
      <ul className="hidden gap-2 font-semibold md:gap-4 lg:flex xl:gap-10">
        {NavData.map(item => (
          <li key={item.id}>
            <a
              href={item.link}
              autoFocus={item.id === 1}
              className="ds-text-gold text-[16px] transition-all outline-none hover:text-[#a08d50] focus:text-[#a08d50] focus:underline"
            >
              {t(`links.${item.title}`)}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default NavContent;
