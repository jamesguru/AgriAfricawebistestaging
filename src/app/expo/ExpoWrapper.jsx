"use client";

import { ExpoDateCounter } from "@/components/expo/Counter";
import ExpoInformation from "./ExpoInformation";
import { fetchSettingInformation } from "@/utils";
import { useEffect, useState } from "react";

export default function ExpoWrapper() {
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
        console.log(response.data);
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
    <>
      <section>
        <div className="relative">
          <div className="container">
            <div className="relative z-40 text-white max-w-2xl pt-20 md:pb-0 md:pt-28 h-[350px] md:h-min">
              <h2 className="text-[21px] font-extrabold">
                2025 Africa International Agricultural Expo
              </h2>
              <h1 className="text-size-22 md:text-size-32 mt-4">
              Improving agricultural productivity in Africa through innovations and market access
              </h1>
              {/* <ExpoDateCounter venuDate={venuDate} venuDetails={venuDetails} /> */}
            </div>
          </div>
        </div>
        <div className="bg-expo-sm md:bg-expo-bg bg-no-repeat lg:bg-center bg-cover bg-agri-radial absolute top-0 bottom-0 z-20 left-0 right-0 h-[530px] md:h-[600px]"></div>
      </section>
      <section>
        <ExpoInformation
          venuDetails={venuDetails}
          venuDate={venuDate}
          venuStartDate={venuStartDate}
        />
      </section>
    </>
  );
}
