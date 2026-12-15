import { userJourneyData } from "../../utils/data"
import UserJourneyCard from "../molecules/userjourneycard"
import { useTranslations } from "next-intl"
import { Text } from "@/shared/components/atoms/Text"
import { Title } from "@/shared/components/atoms/Title"
function UserJourney (){
     const t = useTranslations("guest.home.userJourney")
    return(
            <section className="ds-container">
            <div className="flex flex-col gap-4">
            <Title as="h1" className="ds-text-header!  font-bold mr-10 text-[32px]">{t("title")}</Title>
            <Text as="p" tone="gold" className=" mr-10 text-[22px]"> {t("subtitle")}</Text>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 m-3">
            {userJourneyData.map((item)=>
            <UserJourneyCard key={item.id} item={item} />
            )}
            </div>
        </section>
    )
}
export default UserJourney