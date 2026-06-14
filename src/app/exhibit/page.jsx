import { CheckBox } from "@/components/Checkbox/Checkbox";
import { VisitorsTab, ExhibitsTab } from "../components/Tabs/ExpoPageTabs";
import ExpoAccordian from "../components/accordian/ExpoAccordian";
import Free_E_Ticket from "@/components/Free_E_Ticket/Free_E_Ticket";
import { PAGEAEXHIBITORS } from "../../utils/index";
import ExhibitWrapper from "./ExhibitWrapper";

export const metadata = {
  title: PAGEAEXHIBITORS,
  description: PAGEAEXHIBITORS,
};

const page = () => {
  const visitPageCheck = [
    { id: 1, checkLabel: "10+ Countries" },
    { id: 2, checkLabel: "200+ Exhibitors" },
    { id: 3, checkLabel: "5000+ Visitors" },
    { id: 4, checkLabel: "10+ Strategic Partners" },
    // { id: 4, checkLabel: "300K USD Media Value" },
  ];
  return (
    <>
      <ExhibitWrapper />
      <section>
        <div className="bg-black-03">
          <div className="container">
            <div>
              <h2 className="text-size-21 md:text-3xl text-jade-50 font-normal pt-14 md:pt-0">
                Participate in Africa’s most Prestigious Showcase of
                Agricultural Innovative Excellence
              </h2>
              <div className="md:flex gap-4 mt-8">
                <h3 className="text-size-32 md:text-size-32 max-w-[260px] md:max-w-xs leading-10 md:leading-[48px] text-jade-50 font-extrabold ">
                  Information. Connection. Inspiration.
                </h3>
                <div className="py-5">
                  <p>
                    Take Your place at Africa’s leading gathering of key players
                    in government, agricultural technology & practices, as well
                    as producers of all scales across numerous agricultural
                    value chains.
                  </p>
                  <div className="flex flex-col sm:flex-row flex-wrap lg:flex-nowrap gap-2.5 mt-3">
                    {visitPageCheck.map((checkItem) => (
                      <CheckBox
                        key={checkItem.id}
                        checked
                        className="px-1 bg-white xl:flex-1 items-start h-16"
                      >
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
              <ExhibitsTab />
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
      <Free_E_Ticket />
    </>
  );
};

export default page;
