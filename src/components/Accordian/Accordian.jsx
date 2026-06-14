"use client";

import { Accordion, Flowbite } from "flowbite-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Aboutaccordion() {
  const [accordianState, setAccordianState] = useState({
    ac1Collapse: false,
    ac2Collapse: false,
    ac3Collapse: false,
  });
  const customTheme = {
    content: {
      base: "new-class py-5 px-5 dark:bg-gray-900",
    },
    title: {
      arrow: {
        base: "new-class-two h-6 w-6 shrink-0 text-black",
        open: {
          off: "",
          on: "rotate-180",
        },
      },
    },
  };
  console.log(accordianState);
  useEffect(() => {}, [accordianState]);
  return (
    <>
      <Flowbite theme={{ theme: customTheme }}>
        <Accordion
          className="bg-white border-none border dark:divide-gray-0 mb-11"
          collapseAll
        >
          <Accordion.Panel>
            <Accordion.Title
              className="accordian-modifier items-start bg-white hover:bg-white focus:outline-none focus-visible:outline-none focus:ring-0 focus-visible:ring-0 text-2xl font-extrabold text-black py-10 px-12"
              onClickCapture={() => {
                setAccordianState((prevStat) => ({
                  ...prevStat,
                  ac1Collapse: !prevStat.ac1Collapse,
                }));
              }}
            >
              <p className="flex justify-between">
                Agri Africa Expo and Conference
                {!accordianState.ac1Collapse ? (
                  <span className="accordion-btn-plus"></span>
                ) : (
                  <span className="accordion-btn-minus"></span>
                )}
              </p>
              <span className="block py-[22px] text-base font-normal">
                Our vision is to unleash the true wealth of Africa that lies in
                its soil, and to make farming a desirable and dignified
                vocation. With partners and stakeholders, we can make
                agriculture a source of wealth and prosperity for our region and
                our people.
              </span>
              {/* <Link href={"/"} className="text-base font-bold">
                Read More
              </Link> */}
            </Accordion.Title>
            <Accordion.Content className="border-t-0 divide-y-0 px-12 pb-10 pt-0 border-transparent">
              <div>
                <h3 className="text-2xl font-bold text-jade-50">
                  2025 Agri Africa Expo and conference:
                </h3>
                <p className="py-4 text-2xl text-jade-50 font-medium">
                  Theme: Improving agricultural productivity in Africa through innovations and market access 
                </p>
                <p className="text-base text-black font-normal">
                  The 2025 Agri Africa Expo and Conference is a continuation of
                  our previous successful events that showcased the potential,
                  innovation, and connection of agriculture in the region. Our
                  vision is to unleash the true wealth of Africa that lies in
                  its soil, and to make farming a desirable and dignified
                  vocation. We believe these interactive engagements will
                  catalysecatalyze Agricultural; which will change lives as it’s
                  the source of livelihood for two-thirds of its population and
                  contributing up to 60 percent of its GDP and exports.
                </p>
                <div className="grid md:grid-cols-3 grid-cols-1 gap-5 mt-7">
                  <div className="bg-black/5 p-7">
                    <p className="text-moss-50 font-bold pb-1">Showcase</p>
                    <p className="text-black">
                      the potential, innovation and connection of agriculture in
                      the region.
                    </p>
                  </div>
                  <div className="bg-black/5 p-7">
                    <p className="text-moss-50 font-bold pb-1">Address</p>
                    <p className="text-black">
                      the challenges and Opportunities of enhancing production
                      capacities, Quality and standard in our Agricultural
                      values chains.
                    </p>
                  </div>
                  <div className="bg-black/5 p-7">
                    <p className="text-moss-50 font-bold pb-1">collabrate</p>
                    <p className="text-black">
                      the challenges and Opportunities of enhancing production
                      capacities, Quality and standard in our Agricultural
                      values chains.the challenges and Opportunities of
                      enhancing production capacities, Quality and standard in
                      our Agricultural values chains.
                    </p>
                  </div>
                </div>
              </div>
            </Accordion.Content>
          </Accordion.Panel>
        </Accordion>
        <Accordion
          className="bg-white border-none border dark:divide-gray-0 mb-11"
          collapseAll
        >
          <Accordion.Panel className="mt-8">
            <Accordion.Title
              className="accordian-modifier items-start bg-white hover:bg-white focus:outline-none focus-visible:outline-none focus:ring-0 focus-visible:ring-0 text-2xl font-extrabold text-black py-10 px-12"
              onClickCapture={() => {
                setAccordianState((prevStat) => ({
                  ...prevStat,
                  ac2Collapse: !prevStat.ac2Collapse,
                }));
              }}
            >
              <p className="flex justify-between">
                Organizing Agricultural Value Chains
                {!accordianState.ac2Collapse ? (
                  <span className="accordion-btn-plus"></span>
                ) : (
                  <span className="accordion-btn-minus"></span>
                )}
              </p>
              <span className="block py-[22px] text-base font-normal">
                Agricultural value chains are far more than just a technical
                process. They weave together the human stories that shape our
                world. They chart the journey of food and other products from
                creation to consumption, capturing the collaborative endeavors
                of farmers, traders, processors, retailers, and consumers along
                the way.
              </span>
              {/* <Link href={"/"} className="text-base font-bold">
                Read More
              </Link> */}
            </Accordion.Title>
            <Accordion.Content className="border-t-0 divide-y-0 px-12 pb-10 pt-0 border-transparent">
              <div>
                <h3 className="text-2xl font-bold text-jade-50">
                  2025 Agri Africa Expo and conference:
                </h3>
                <p className="py-4 text-2xl text-jade-50 font-medium">
                  Theme: Improving agricultural productivity in Africa through innovations and market access 
                </p>
                <p className="text-base text-black font-normal">
                  The 2025 Agri Africa Expo and Conference is a continuation of
                  our previous successful events that showcased the potential,
                  innovation, and connection of agriculture in the region. Our
                  vision is to unleash the true wealth of Africa that lies in
                  its soil, and to make farming a desirable and dignified
                  vocation. We believe these interactive engagements will
                  catalysecatalyze Agricultural; which will change lives as it’s
                  the source of livelihood for two-thirds of its population and
                  contributing up to 60 percent of its GDP and exports.
                </p>
                <div className="grid md:grid-cols-3 grid-cols-1 gap-5 mt-7">
                  <div className="bg-black/5 p-7">
                    <p className="text-moss-50 font-bold pb-1">Showcase</p>
                    <p className="text-black">
                      the potential, innovation and connection of agriculture in
                      the region.
                    </p>
                  </div>
                  <div className="bg-black/5 p-7">
                    <p className="text-moss-50 font-bold pb-1">Address</p>
                    <p className="text-black">
                      the challenges and Opportunities of enhancing production
                      capacities, Quality and standard in our Agricultural
                      values chains.
                    </p>
                  </div>
                  <div className="bg-black/5 p-7">
                    <p className="text-moss-50 font-bold pb-1">collabrate</p>
                    <p className="text-black">
                      the challenges and Opportunities of enhancing production
                      capacities, Quality and standard in our Agricultural
                      values chains.the challenges and Opportunities of
                      enhancing production capacities, Quality and standard in
                      our Agricultural values chains.
                    </p>
                  </div>
                </div>
              </div>
            </Accordion.Content>
          </Accordion.Panel>
        </Accordion>

        <Accordion
          className="bg-white border-none border dark:divide-gray-0 mb-11"
          collapseAll
        >
          <Accordion.Panel className="mt-8">
            <Accordion.Title
              className="accordian-modifier items-start bg-white hover:bg-white focus:outline-none focus-visible:outline-none focus:ring-0 focus-visible:ring-0 text-2xl font-extrabold text-black py-10 px-12"
              onClickCapture={() => {
                setAccordianState((prevStat) => ({
                  ...prevStat,
                  ac3Collapse: !prevStat.ac3Collapse,
                }));
              }}
            >
              <p className="flex justify-between">
                B2B Connections
                {!accordianState.ac3Collapse ? (
                  <span className="accordion-btn-plus"></span>
                ) : (
                  <span className="accordion-btn-minus"></span>
                )}
              </p>
              <span className="block py-[22px] text-base font-normal">
                In agriculture, fresh B2B connections can ignite growth and
                innovation. Imagine finding a partner who supercharges Your
                yields with cutting-edge technology or aligns with Your
                sustainability goals. These collaborations aren't just
                beneficial—they're game-changers, driving the industry forward
                and sowing seeds for a prosperous future.
              </span>
              {/* <Link href={"/"} className="text-base font-bold">
                Read More
              </Link> */}
            </Accordion.Title>
            <Accordion.Content className="border-t-0 divide-y-0 px-12 pb-10 pt-0 border-transparent">
              <div>
                <h3 className="text-2xl font-bold text-jade-50">
                  2025 Agri Africa Expo and conference:
                </h3>
                <p className="py-4 text-2xl text-jade-50 font-medium">
                  Theme: Improving agricultural productivity in Africa through innovations and market access 
                </p>
                <p className="text-base text-black font-normal">
                  The 2025 Agri Africa Expo and Conference is a continuation of
                  our previous successful events that showcased the potential,
                  innovation, and connection of agriculture in the region. Our
                  vision is to unleash the true wealth of Africa that lies in
                  its soil, and to make farming a desirable and dignified
                  vocation. We believe these interactive engagements will
                  catalysecatalyze Agricultural; which will change lives as it’s
                  the source of livelihood for two-thirds of its population and
                  contributing up to 60 percent of its GDP and exports.
                </p>
                <div className="grid md:grid-cols-3 grid-cols-1 gap-5 mt-7">
                  <div className="bg-black/5 p-7">
                    <p className="text-moss-50 font-bold pb-1">Showcase</p>
                    <p className="text-black">
                      the potential, innovation and connection of agriculture in
                      the region.
                    </p>
                  </div>
                  <div className="bg-black/5 p-7">
                    <p className="text-moss-50 font-bold pb-1">Address</p>
                    <p className="text-black">
                      the challenges and Opportunities of enhancing production
                      capacities, Quality and standard in our Agricultural
                      values chains.
                    </p>
                  </div>
                  <div className="bg-black/5 p-7">
                    <p className="text-moss-50 font-bold pb-1">collabrate</p>
                    <p className="text-black">
                      the challenges and Opportunities of enhancing production
                      capacities, Quality and standard in our Agricultural
                      values chains.the challenges and Opportunities of
                      enhancing production capacities, Quality and standard in
                      our Agricultural values chains.
                    </p>
                  </div>
                </div>
              </div>
            </Accordion.Content>
          </Accordion.Panel>
        </Accordion>

        <Accordion
          className="bg-white border-none border dark:divide-gray-0 mb-11"
          collapseAll
        >
          <Accordion.Panel className="mt-8">
            <Accordion.Title className="accordian-modifier-not items-start bg-white hover:bg-white focus:outline-none focus-visible:outline-none focus:ring-0 focus-visible:ring-0 text-2xl font-extrabold text-black py-10 px-12">
              Market Access
              <span className="block py-[22px] text-base font-normal">
                Access to new markets is not just growth—it's a journey into
                unexplored territories in agriculture. It's about connecting
                with diverse consumers, embracing innovation, and meeting unique
                challenges head-on. But most importantly, it's seeing Your
                produce enrich lives globally, amplifying the significance of
                Your work. With Agri Africa, let's make a difference—one market,
                one connection at a time.
              </span>
            </Accordion.Title>
          </Accordion.Panel>
        </Accordion>

        <Accordion
          className="bg-white border-none border dark:divide-gray-0 "
          collapseAll
        >
          <Accordion.Panel className="mt-8">
            <Accordion.Title className="accordian-modifier-not items-start bg-white hover:bg-white focus:outline-none focus-visible:outline-none focus:ring-0 focus-visible:ring-0 text-2xl font-extrabold text-black py-10 px-12">
              Raising quality standards
              <span className="block py-[22px] text-base font-normal">
                At Agri-Africa, we champion high-quality practices because
                better products mean better markets, higher returns, and a
                prosperous future for our farmers. Research indicates quality of
                agricultural produce directly influences market success and
                return on investment. And, improved livelihoods has been linked
                to growth in agricultural output. Food safety standards, a proxy
                for product quality, shape trade flows in high-value export
                markets. And domestically, farmers producing high-quality
                commodities benefit more from unified agricultural wholesale
                markets.
              </span>
            </Accordion.Title>
          </Accordion.Panel>
        </Accordion>
      </Flowbite>
    </>
  );
}
