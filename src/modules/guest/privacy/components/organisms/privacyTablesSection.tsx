import { useTranslations } from "next-intl"
import { PrivacyTablesData } from "../../data/privacyData"
import PrivacyTableOne from "../molecules/PrivacyTableOne"
import { Title } from "@/shared/components/atoms/Title"

function PrivacyTablesSection() {
      const t = useTranslations("privacyPage")

    return(
        <section className="max-w-[90%] mx-auto">
          <div className="mt-10 ms-10">
              <Title as="h1">{t("contents.sectionTitle")}</Title>
          </div>
          <div className="grid md:grid-cols-4 grid-cols-1 gap-1 mt-10 m-4 rounded-2xl overflow-hidden">
						{
							PrivacyTablesData.map((item) => (
								<PrivacyTableOne key={item.id} item={item} />))
						}
          </div>
        </section>
    )
}
export default PrivacyTablesSection
