"use client";
import { ticket } from "@/assets/images";
import { GreenButton } from "../Buttons/Buttons";
import { usePathname } from "next/navigation";
import { RouteSelect, SingleLineTextSkeleton } from "@/utils";
const Ticketbox = ({ className, venuDetails, venuDate, venuStartDate }) => {
  const routeName = usePathname();
  console.log(venuStartDate);
  return (
    <>
      <div className={`z-40 ${className ? className : ""}`}>
        <ul className="text-white text-base font-semibold">
          <li>
            <strong>Date:</strong>
            <span> 28 – 31 October 2025</span>
          </li>
          <li className="mt-4">
            <strong>Venue:</strong>{" "}
            {venuDetails.status ? (
              venuDetails.data.find((e) => e.key === "VENUE_LOCATION")?.value ??
              "KICC, Nairobi, Kenya"
            ) : (
              <SingleLineTextSkeleton
                baseColor={routeName === "/visit" ? "#e99f28" : "#256d8d"}
              />
            )}
          </li>
          <li className="mt-4">
            <strong>Theme:</strong>{" "}
            {venuDetails.status ? (
              venuDetails.data.find((e) => e.key === "VENUE_THEME")?.value ??
              " Improving agricultural productivity in Africa through innovations and market access"
            ) : (
              <SingleLineTextSkeleton
                baseColor={routeName === "/visit" ? "#e99f28" : "#256d8d"}
              />
            )}
          </li>
        </ul>
        <div className="mt-4">
          {routeName === "/visit" ? (
            <GreenButton
              pathName={RouteSelect.visitor.register}
              className="px-5 py-1.5 md:py-3 w-full md:w-fit text-center"
            >
              <img src={ticket} alt="" className="inline-block mr-2" />
              register
            </GreenButton>
          ) : routeName === "/exhibit" ? (
            <GreenButton
              pathName={RouteSelect.exhibitors.register}
              className="px-5 py-1.5 md:py-3 w-full md:w-fit text-center"
            >
              <img src={ticket} alt="" className="inline-block mr-2" />
              Register
            </GreenButton>
          ) : null}
        </div>
      </div>
    </>
  );
};

export default Ticketbox;
