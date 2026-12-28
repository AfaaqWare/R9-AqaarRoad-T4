import AddPropertiesLayout from "@/modules/properties/layout/AddPropertiesLayout";
import FooterPropertyLayouts from "@/modules/properties/components/organisms/footerPropertyLayouts";
import ImageHeaderProperties from "@/modules/properties/components/organisms/imageHeaderProperties";
import {type ReactNode , Suspense } from "react";
function PropertiesLayout ({ children }: { children: ReactNode }){
    return(
        <div>
            <ImageHeaderProperties/>
            <Suspense>
            <AddPropertiesLayout />   
            </Suspense>
           <div className="p-4 mt-4">{children}</div> 
            <FooterPropertyLayouts/>
        </div>
    )
}
export default PropertiesLayout