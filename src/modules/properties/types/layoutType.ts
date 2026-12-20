import { LucideIcon } from "lucide-react";




// properties steps Types
export  type AddPropertiesStepKey = "stepOne" | "stepTwo" | "stepThree" | "stepFour";
export interface AddPropertiesStep {
    id:number;
    key:AddPropertiesStepKey;
}
// Properties Footer Types
export type FooterPropertylayoutKeyTitle = "footerTitleOne" | "footerTitleTwo" | "footerTitleThree" | "footerTitleFour";
export type FooterPropertylayoutKeyDescription = "footerDescriptOne" |"footerDescriptTwo"  | "footerDescriptThree" |"footerDescriptFour" 
export interface FooterPropertylayout {
    id:number;
    titleKey:FooterPropertylayoutKeyTitle;
    descriptionKey:FooterPropertylayoutKeyDescription;
    icon:LucideIcon;
}