import PrivacyCommitmentCard from "@/modules/guest/privacy/components/organisms/privacyCommitmentCard";
import PrivacyHeroSection from "@/modules/guest/privacy/components/organisms/privacyHeroSection";
import PrivacyTablesSection from "@/modules/guest/privacy/components/organisms/privacyTablesSection";
import { PrivacyBottomSection } from "@/modules/guest/privacy/components/organisms/PrivacyBottomSection";

export default function PrivacyPage () {
    return (
        <main className="ds-bg-primary-300 flex-1">
            <PrivacyHeroSection/>
            <PrivacyTablesSection/>
            <PrivacyCommitmentCard/>
            <PrivacyBottomSection />
        </main>
    )
}