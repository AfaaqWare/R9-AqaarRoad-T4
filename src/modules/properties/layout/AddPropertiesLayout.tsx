import PropertiesSteps from "../components/organisms/propertiesSteps";
import { AddPropertiesLayoutProps } from "../types/layoutType";
function AddPropertiesLayout({ children }: AddPropertiesLayoutProps) {
  return(
    <div>
      <PropertiesSteps/>
      {children}
    </div>
  )
}

export default AddPropertiesLayout;