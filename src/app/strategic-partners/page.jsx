import GlobalHeader from "../../components/Header/GlobalHeader";
import PartnerWithUse from '../../components/Strategic_partners/Strategicpartners'
export default function StrategicPartners() {
    return (
        <>
            <GlobalHeader type="Aboutus" title="Strategic Partners" />
            <PartnerWithUse skeletoncount={20} slice="none" />
        </>
    )
}