import AddPropertiesLayout from "@/modules/properties/layout/AddPropertiesLayout";
import FooterPropertyLayouts from "@/modules/properties/components/organisms/footerPropertyLayouts";
import ImageHeaderProperties from "@/modules/properties/components/organisms/imageHeaderProperties";
function TestedPage (){
    return(
        <div>
            <ImageHeaderProperties/>
            <AddPropertiesLayout />   
            <FooterPropertyLayouts/>
        </div>
    )
}
export default TestedPage