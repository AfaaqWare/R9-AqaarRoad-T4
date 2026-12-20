import AddPropertiesLayout from "@/modules/properties/layout/AddPropertiesLayout";
import FooterPropertyLayouts from "@/modules/properties/layout/footerPropertyLayouts";
import ImageHeaderProperties from "@/modules/properties/layout/imageHeaderProperties";
import {type ReactNode } from "react";
function PropertiesLayout ({ children }: { children: ReactNode }){
    return(
        <div>
            <ImageHeaderProperties/>
            <AddPropertiesLayout currentStep={3}/>   
            {children}
            <FooterPropertyLayouts/>
        </div>
    )
}
export default PropertiesLayout