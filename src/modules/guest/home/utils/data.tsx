// UserJourney Data Object 
import {SearchIcon,CalendarIcon, FileTextIcon } from "@/assets/icons/icons"
import type { UserJourneyType } from "../../types/types"
export const userJourneyData = [
    {
        id: 1,
        key:"choosingProperty",
        icon: SearchIcon,
    },

    {
        id: 2,
        key:"inspection",
        icon:CalendarIcon,
    },

    {
        id: 3,
        key:"contracts",
        icon:FileTextIcon,
    }
] as const satisfies readonly UserJourneyType[]

export const heroStats = [
  { key: "trustedPartners" },
  { key: "exclusiveProjects" },
  { key: "availableProperties" },
] as const;