import { StaticImageData } from "next/image";
import { type ReactNode } from "react"
// properties steps Types
export  type AddPropertiesStepKey = "stepOne" | "stepTwo" | "stepThree" | "stepFour";
export interface AddPropertiesStep {
    id:number;
    key:AddPropertiesStepKey;
    segment?:string | null
}
// Properties Footer Types
export type FooterPropertylayoutKeyTitle = "footerTitleOne" | "footerTitleTwo" | "footerTitleThree" | "footerTitleFour";
export type FooterPropertylayoutKeyDescription = "footerDescriptOne" |"footerDescriptTwo"  | "footerDescriptThree" |"footerDescriptFour" 
export interface FooterPropertylayout {
    id:number;
    titleKey:FooterPropertylayoutKeyTitle;
    descriptionKey:FooterPropertylayoutKeyDescription;
    icon:StaticImageData;
}

export interface AddPropertiesLayoutProps {
  currentStep?: number;
  children?: ReactNode;
}