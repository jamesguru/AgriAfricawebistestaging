import ExpoAccordian from "../components/accordian/ExpoAccordian";
import GlobalHeader from "../../components/Header/GlobalHeader";

export default function Faqs() {
    return (
        <>
            <GlobalHeader type="visitor" title="Frequently Asked Question's" />
            <section>
                <div className="container">
                    <div className="pt-16">
                        <ExpoAccordian />
                    </div>
                </div>
            </section>
        </>
    )
}