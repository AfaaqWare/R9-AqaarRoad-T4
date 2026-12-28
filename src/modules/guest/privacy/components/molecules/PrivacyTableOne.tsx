import { PrivacyTablesTypes } from "@/modules/guest/types/privacyPage"
import { useTranslations } from "next-intl"

interface PrivacyTablesProps {
  item: PrivacyTablesTypes
}

function PrivacyTableOne ({item}:PrivacyTablesProps) {
     const t = useTranslations("privacyPage")
    return(
        <div className="border ds-border-gold-normal m-8 bg-table rounded-lg">
          <div className="flex items-center ms-4">
            <span> {item.icon} </span>
            <h2 className="p-4 text-[20px] text-black">{t(`cards.item${item.id}`)}</h2>
          </div>
        </div>
    )
}
export default PrivacyTableOne