import { MessagaesIconSvg,ImageIconSvg,NoteIconSvg,WriteTextIconSvg} from "@/assets/icons/icons"

// properties steps data
import { FooterPropertylayout } from "../types/layoutType";
import { AddPropertiesStep } from "../types/layoutType";
export const addPropertiesData: AddPropertiesStep[] = [
    {id:1, key:"stepOne"},
    {id:2, key:"stepTwo"},
    {id:3, key:"stepThree"},
    {id:4, key:"stepFour"},
]
// Properties Footer data
export const FooterPropertylayoutData : FooterPropertylayout[] =[
    {
        id:1, 
        titleKey:"footerTitleOne",
        descriptionKey:"footerDescriptOne",
        icon:ImageIconSvg,
    },

    {
        id:2, 
        titleKey:"footerTitleTwo",
        descriptionKey:"footerDescriptTwo",
        icon:WriteTextIconSvg,
    },

    {
        id:3, 
        titleKey:"footerTitleThree",
        descriptionKey:"footerDescriptThree",
        icon:NoteIconSvg,
    },

    {
        id:4, 
        titleKey:"footerTitleFour",
        descriptionKey:"footerDescriptFour",
        icon:MessagaesIconSvg,
    }
]