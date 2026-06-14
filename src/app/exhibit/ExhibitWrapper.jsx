"use client";
import { ExpoDateCounter } from "@/components/expo/Counter";
import Ticketbox from "@/components/expo/Ticketbox";
import { fetchSettingInformation } from "@/utils";
import { useEffect, useState } from "react";

export default function ExhibitWrapper() {
  const [venuDetails, setVenuDetails] = useState({
    status: false,
    message: "processing..!",
    data: [],
  });
  const [venuDate, setVenuDate] = useState("");
  const [venuStartDate, setStartVenuDate] = useState("");

  const [overViewLoading, setOverViewLoading] = useState(true);

  async function getExpoDateCounter() {
    try {
      const response = await fetchSettingInformation("VENUEDETAILS");
      if (response.status) {
        setVenuDetails({
          ...response,
        });
        const venuDateInfor = response.data.find(
          (e) => e.key === "EXPO_END_DATE"
        );
        setVenuDate(venuDateInfor.value);
        const venuStartDateInfor = response.data.find(
          (e) => e.key === "EXPO_START_DATE"
        );
        setStartVenuDate(venuStartDateInfor.value);
      }
    } catch (e) {}
  }

  useEffect(() => {
    getExpoDateCounter();
  }, []);
  return (
    <section>
      <div className="relative bg-black-03">
        <div className="container">
          <div className="pt-20 h-[373px] md:h-[530px]">
            <div className="md:flex justify-between">
              <div className="relative z-40 text-white">
                <h1 className="text-size-21 md:text-xl mt-4 font-extrabold uppercase">
                  2025 Africa International Agricultural Expo
                  <span className="text-size-32 md:text-[52px] block tracking-[4.2px] mt-3 leading-tight">
                    Exhibitors
                  </span>
                </h1>
                {/* <ExpoDateCounter
                  venuDate={venuDate}
                  venuDetails={venuDetails}
                /> */}
              </div>

              <Ticketbox
                venuDate={venuDate}
                venuDetails={venuDetails}
                venuStartDate={venuStartDate}
                className="bg-black/50 hidden md:block max-w-sm lg:max-w-md px-6 py-10 lg:p-10 "
              />
            </div>
            {/* <div className="bg-right bg-exhibiter-sm md:bg-exhibiter-xs bg-no-repeat md:bg-center bg-cover bg-agri-radial absolute top-0 bottom-0 z-20 left-0 right-0 h-[530px] md:h-[600px] "></div> */}
            {/* <div className="bg-black/75 md:hidden relative z-40"> */}
            {/* <Ticketbox venuDate={venuDate} venuDetails={venuDetails} venuStartDate={venuStartDate} className="px-7 py-10 md:p-10 max-w-lg mx-auto" /> */}
            {/* </div> */}
          </div>
        </div>
      </div>
      <div className="bg-exhibiter-xs bg-exhibiter-sm md:bg-exhibiter-lg bg-no-repeat md:bg-center bg-cover absolute top-0 bottom-0 z-20 left-0 right-0 h-[474px] md:h-[600px]"></div>

      <div className="bg-black/75 md:hidden relative z-40">
        <Ticketbox
          venuDate={venuDate}
          venuDetails={venuDetails}
          venuStartDate={venuStartDate}
          className="px-7 py-10 md:p-10 max-w-lg mx-auto"
        />
      </div>
    </section>
  );
}
