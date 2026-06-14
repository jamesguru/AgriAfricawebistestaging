import React from "react";
import { PAGEEVENT } from "@/utils";
import EventForm from "./EventForm";

export const metadata = {
  title: PAGEEVENT,
  description: PAGEEVENT,
};

const page = () => {
  return (
    <>
      <section>
        <div className="relative">
          <div className="container">
            <div className="relative z-[9] text-white max-w-xl md:pb-0 py-20 md:pt-28 h-[350px] md:h-[443px]">
              <h2 className="text-2xl font-extrabold tracking-[1.2px] uppercase pb-4">
                Partner Events
              </h2>
              <h1 className="text-lg font-normal leading-6">
                Our mission is to empower farmers and delight consumers by
                transforming how food is grown, delivered, and enjoyed.
              </h1>
            </div>
          </div>
        </div>
        <div className="bg-Register bg-no-repeat lg:bg-center bg-cover absolute top-0 bottom-0  left-0 right-0 lg:h-[600px] md:h-[586px] h-[516px]"></div>
      </section>
      <section className="bg-primary-orange">
        <div className="container">
          <EventForm />
        </div>
      </section>
    </>
  );
};

export default page;
