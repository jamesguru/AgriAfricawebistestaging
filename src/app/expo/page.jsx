import { React } from "react";

import {
  healthLine,
  cowImg,
  droneImg,
  droneLine,
  gardenImg,
  gardenLine,
  tractorImg,
  tractorLine,
  ChevronDown,
} from "@/assets/images";
import { CheckBox } from "@/components/Checkbox/Checkbox";

import Link from "next/link";
import {
  PAGEATHEEXPO,
  RouteSelect,
  conferencePrograme,
  formatDate,
  formatTime
} from "@/utils";
import ExpoWrapper from "./ExpoWrapper";
import ExpoHornableGuest from "./ExpoHornableGuest";
import ExpoConferenceProgram from "./ExpoConferenceProgram";


export const metadata = {
  title: PAGEATHEEXPO,
  description: PAGEATHEEXPO,
};

export default function page() {



  return (
    <>
      <ExpoWrapper />
      <section>
        <div className="bg-black-03 pt-10 pb-10 md:pt-10 md:pb-16">
          <div className="container hidden">
            <div className="md:flex gap-16">
              <div className="md:w-1/2 lg:w-5/12">
                <h2 className="text-jade-50 text-size-21 md:text-size-32 font-semibold leading-8 md:leading-10">
                  <span className="font-extrabold">
                    Agri Africa Expo and Conference:
                  </span>
                  Raise Your expectations
                </h2>
                <p className="text-sm md:text-base mt-4">
                  At Agri-Africa, we see the 4-day expo and conference as a
                  catalyst for lasting business and growth. For both visitors
                  and exhibitors, we ensure that meaningful connections are
                  created, nurtured, and taken to a value creating conclusion.
                </p>
              </div>
              <div className="md:w-1/2 lg:w-7/12 mt-8 md:mt-0">
                <h3>We do this through</h3>
                <div className="mt-3">
                  <CheckBox className={"bg-white py-3.5 px-3 md:px-9 mt-3"}>
                    A trade portal where exhibitors can remarket to visitors
                  </CheckBox>
                  <CheckBox className={"bg-white py-3.5 px-3 md:px-9 mt-3"}>
                    Organizing value chains so exhibitors can engage with large
                    numbers of buyers within their area of specialty.
                  </CheckBox>
                  <CheckBox className={"bg-white py-3.5 px-3 md:px-9 mt-3"}>
                    A winning guest list of government and non-government
                    leaders.
                  </CheckBox>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full">
        <div className="bg-black-03">
          <div className="container">
            <div className="text-jade-50 row-start-4 md:row-start-6 row-end-5 md:row-end-7 ">
              <h2 className="text-size-21 md:text-size-32 font-extrabold">
                Honored Guests
              </h2>
              <p className="text-lg md:text-base text-black mt-3">
                Take Your place at Africa’s leading gathering of key players in
                government, agricultural technology & practices, as well as
                producers of all scales across numerous agricultural value
                chains.
              </p>
            </div>
          
            <ExpoHornableGuest />
          
            <ExpoConferenceProgram />
          
            <div className="flex gap-3 md:gap-9 justify-center text-white py-14 px-4 text-xs uppercase font-medium">
              <Link
                href={RouteSelect.visitor.page}
                className="bg-primary-orange py-2 px-5 flex items-center gap-2 rounded-sm"
              >
                Visitor Information
                <img
                  src={ChevronDown}
                  height={20}
                  width={20}
                  alt=""
                  className="-rotate-90 md:block hidden"
                />
              </Link>
              <Link
                href={RouteSelect.exhibitors.page}
                className="bg-primary-blue py-2 px-5 flex items-center gap-2 rounded-sm"
              >
                Exhibitor Information
                <img
                  src={ChevronDown}
                  height={20}
                  width={20}
                  alt=""
                  className="-rotate-90 md:block hidden"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// export default page;
