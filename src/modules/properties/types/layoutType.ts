import { LucideIcon } from "@/assets/icons/icons";
import { type ReactNode } from "react"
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

export interface AddPropertiesLayoutProps {
  currentStep?: number;
  children?: ReactNode;
}