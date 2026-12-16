import NavData from "../../utils/NavData";
import { useTranslations } from "next-intl";

function NavContent() {
  const t = useTranslations("guest.navbar");

  return (
    <nav className="flex-1">
      <ul className="hidden lg:flex gap-2 md:gap-4 xl:gap-10 font-semibold">
        {NavData.map((item) => (
          <li key={item.id}>
            <a
              href={item.link}
              autoFocus={item.id === 1}
              className="text-[#B9A666] hover:text-[#a08d50] focus:text-[#a08d50] focus:underline outline-none transition-all text-[16px]"
            >
              {t(`links.${item.key}`)}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default NavContent;
