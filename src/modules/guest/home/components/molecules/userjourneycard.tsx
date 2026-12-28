import { UserJourneyType } from "@/modules/guest/types/types"
import { useTranslations } from "next-intl"
import { Text } from "@/shared/components/atoms/Text"
import { Title } from "@/shared/components/atoms/Title"
interface UserJourneyCardProps {
    item: UserJourneyType;
}
function UserJourneyCard ({item}:UserJourneyCardProps){
    const IconComponent = item.icon
    const t = useTranslations("guest.home.userJourney")
    return(
        <div className="h-full">
                <div className="bg-secondary p-[24px]  border-1 ds-border rounded-2xl flex h-full flex-col ">
                <div className=" border-1 border-primary  p-3 w-fit">
                <IconComponent className="text-primary w-8 h-8 "/>
                </div>
                <Title as="h1" className="text-white text-[24px] font-bold mt-4">{t(`cards.${item.key}.title`)}</Title>
                <Text as="p" className="ds-text-white-alt!  text-[16px] mt-4  ">{t(`cards.${item.key}.description`)}</Text>
            </div> 
        </div>    
    )
}
export default UserJourneyCard
