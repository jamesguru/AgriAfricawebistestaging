import { ExpoDateCounter } from "@/components/expo/Counter";
import Ticketbox from "@/components/expo/Ticketbox";
import { CheckBox } from "@/components/Checkbox/Checkbox";
import ExpoAccordian from "../components/accordian/ExpoAccordian";
import { VisitorsTab } from "../components/Tabs/ExpoPageTabs";
import Book_stand from "@/components/Book_stand/Book_stand";
import { PAGEVISITORS } from "@/utils";
import VisitorBox from "./VisitorBox";

export const metadata = {
    title: PAGEVISITORS,
    description: PAGEVISITORS,
}

const page = () => {
    const visitPageCheck = [
        { id: 1, checkLabel: "10+ Countries" },
    { id: 2, checkLabel: "200+ Exhibitors" },
    { id: 3, checkLabel: "5000+ Visitors" },
    { id: 4, checkLabel: "10+ Strategic Partners" }
    ]
    return (
        <>
            <VisitorBox />
            <section>
                <div className="bg-black-03">
                    <div className="container">
                        <div>
                            <h2 className="text-size-21 md:text-3xl text-jade-50 font-normal pt-14 md:pt-0">Discover the Latest Products, Practices, and Innovations in Agriculturaltoday!</h2>
                            <div className="md:flex gap-4 mt-8">
                                <h3 className="text-size-32 md:text-size-32 max-w-[260px] md:max-w-xs leading-10 md:leading-[48px] text-jade-50 font-extrabold">Information. Connection. Inspiration.</h3>
                                <div className="py-5">
                                    <p>Join the 4-day agribusiness fest! We are a community that leverages innovation, technology, and business connections to unlock wealth in agriculture.</p>
                                    <div className="flex flex-col sm:flex-row gap-2.5 flex-wrap mt-3">
                                        {visitPageCheck.map(checkItem => (
                                            <CheckBox key={checkItem.id} className="p-3 bg-white h-14">
                                                {checkItem.checkLabel}
                                            </CheckBox>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section>
                <div className="bg-black-03 text-black-84">
                    <div className="container">
                        <div className="pt-14 pb-4 md:pb-20">
                            <VisitorsTab />
                        </div>
                    </div>
                </div>
            </section>
            <section>
                <div className="container">
                    <div className="pt-16">
                        <h2 className="text-2xl font-extrabold mb-8">FAQs</h2>
                        <ExpoAccordian />
                    </div>
                </div>
            </section>
            <Book_stand />
        </>
    );
};

export default page;
