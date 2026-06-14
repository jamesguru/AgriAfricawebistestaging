"use client";
import { useState } from "react";
import VisitorPopup from "@/components/Common/visitorPopup";
import { GreenButton } from "@/components/Buttons/Buttons";

export default function HomeWrapper() {
  const [popup, setpopup] = useState(false);
  return (
    <>
      <GreenButton
        pathName={""}
        // pathName={RouteSelect.visitor.register}
        type={"button"}
        className="px-5 py-[14px] mt-8"
        onClick={() => {
          setpopup(true);
        }}
      >
        Get Your Free badge
      </GreenButton>
      {popup ? <VisitorPopup onClose={() => setpopup(false)} /> : null}
    </>
  );
}
