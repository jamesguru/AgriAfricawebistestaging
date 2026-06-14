"use client";

import { GreenButton } from "@/components/Buttons/Buttons";
import { OverviewCounter } from "@/components/expo/Counter";
import {
  fetchSettingInformation,
  RouteSelect,
  SingleLineTextSkeleton,
} from "@/utils";
import { useEffect, useState } from "react";
import moment from "moment";
export default function ExpoInformation({
  venuDetails,
  venuDate,
  venuStartDate,
}) {
  return (
    <div className="container">
      <div className="  z-40 relative pb-9 ">
        <div className="md:grid gap-4 md:gap-y-8 gap-x-9 md:grid-cols-2 z-40 relative flex flex-col-reverse">
          <div className="text-jade-50 row-start-4 md:row-start-6 row-end-5 md:row-end-7 mt-14">
            <h2 className="text-size-21 md:text-size-32 font-extrabold">
              Overview
            </h2>
            <p className="text-sm md:text-base text-black mt-3">
              At Agri-Africa, we see the 4-day expo and conference as a catalyst
              for lasting business and growth. For both visitors and exhibitors,
              we ensure that meaningful connections are created, nurtured, and
              taken to a value creating conclusion.{" "}
            </p>
            <div className="grid grid-cols-[repeat(auto-fit,_minmax(200px,_1fr))] gap-4 lg:gap-8  text-center [&>*]:bg-[#E8E8E8] mt-7">
              <OverviewCounter />
            </div>
          </div>
          <div className="px-5 py-[30px] sm:p-8 lg:p-[60px] bg-primary-orange row-start-5 md:row-start-2 xl:row-start-1 row-end-6 md:row-end-7">
            <ul className="text-jade-50 text-base md:text-2xl font-semibold">
              <li>
                <strong>Date:</strong><span> 28 – 31 October 2025</span>
                {/* <strong>Date:</strong><span> To Be Announced</span> */}
                {/* {venuDetails.status ? (
                  <span
                    dangerouslySetInnerHTML={{
                      __html:
                        moment(venuStartDate)
                          .format("Do ")
                          .replace(/(st|nd|rd|th)/g, "<sup>$1</sup>") +
                        " to " +
                        moment(venuDate)
                          .format("Do MMM YYYY")
                          .replace(/(st|nd|rd|th)/g, "<sup>$1</sup>"),
                    }}
                  />
                ) : (
                  <SingleLineTextSkeleton baseColor="#50801f" />
                )} */}
              </li>
              <li className="mt-4">
                <strong>Venue:</strong>{" "}
                {venuDetails.status ? (
                  venuDetails.data.find((e) => e.key === "VENUE_LOCATION")?.value ?? " KICC, Nairobi, Kenya"
                ) : (
                  <SingleLineTextSkeleton baseColor="#50801f" />
                )}
              </li>
              <li className="mt-4">
                <strong>Theme:</strong>{" "}
                {venuDetails.status ? (
                  venuDetails.data.find((e) => e.key === "VENUE_THEME")?.value ??
                  "Improving agricultural productivity in Africa through innovations and market access"
                ) : (
                  <SingleLineTextSkeleton baseColor="#50801f" />
                )}
              </li>
              <li className="text-size-15">
                {venuDetails.status ? (
                  venuDetails.data.find((e) => e.key === "VENUE_OBJECTIVE")?.value ?? "INFORMATION • CONNECTION • INSPIRATION"
                ) : (
                  <SingleLineTextSkeleton baseColor="#50801f" />
                )}
              </li>
            </ul>
            <div className=" text-sm md:text-base text-jade-50 mt-2">
              <strong className="text-jade-50 text-base md:text-2xl  font-extrabold">
                Objectives:
              </strong>{" "}
              <ul className="mt-3 gap-3 flex flex-col text-size-15  list-disc list-inside">
                <li>
                  <strong>Showcasing global agricultural innovations and technologies to the African continent.</strong>
                </li>

                <li>
                  <strong>Highlighting Africa's capabilities and strengths in agriculture.</strong>
                </li>

                <li>
                  <strong>
                  Strengthening mutually beneficial trade relationships between Africa and international partners.
                  </strong>
                </li>
                <li>
                  <strong>
                  Identifying and promoting investment opportunities in Africa’s agricultural sector. 
                  </strong>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="grid gap-4 gap-x-9 md:grid-cols-2">
          {" "}
          <div className="row-start-6 md:row-start-7 text-center py-10 bg-primary-orange">
            <h4 className="font-extrabold text-xl md:text-size-22 text-jade-80">
              Interested in <br />
              <span className="text-[28px] md:text-4xl font-normal uppercase inline-block mt-1.5 md:mt-4">
                attending?
              </span>
            </h4>
            <GreenButton
              pathName={RouteSelect.visitor.page}
              className="py-3 px-5 mt-4"
            >
              Visitor Information
            </GreenButton>
          </div>
          <div className="text-center row-start-7 py-10 bg-primary-blue">
            <h4 className="font-extrabold text-xl md:text-size-22 text-white">
              Interested in <br />
              <span className="text-[28px] md:text-4xl font-normal uppercase inline-block mt-1.5 md:mt-4">
                Exhibiting?
              </span>
            </h4>
            <GreenButton
              pathName={RouteSelect.exhibitors.page}
              className="py-3 px-5 mt-4"
            >
              Exhibitor Information
            </GreenButton>
          </div>
        </div>
      </div>
    </div>
  );
}
