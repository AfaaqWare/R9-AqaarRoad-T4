import { Icon } from "@/shared/components/atoms/Icon"
import  {LockKeyholeIcon} from "@/assets/icons/icons"
function LockIcon (){
    return (
        <div className="flex items-center justify-center mt-10 ds-bg-primary-200 rounded-full mx-auto size-[132px] ">
            <Icon size="xl" icon={LockKeyholeIcon}  className="ds-text-gold-normal" />
        </div>
    )
}
export default LockIcon