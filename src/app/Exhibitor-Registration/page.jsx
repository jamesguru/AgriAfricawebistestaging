import React from "react";
import { GreenButton } from "@/components/Buttons/Buttons";
import Book_stand from "@/components/Book_stand/Book_stand";
import { CheckBox } from "@/components/Checkbox/Checkbox";
import Strategicpartners from "@/components/Strategic_partners/Strategicpartners";
;
import { Upload } from "@/assets/images";
import Free_E_Ticket from "@/components/Free_E_Ticket/Free_E_Ticket";
import ExhibitorForm from "./ExhibitorForm";
import { PAGEAEXHIBITORS } from "@/utils";

export const metadata = {
  title: PAGEAEXHIBITORS,
  description: PAGEAEXHIBITORS,
}


const page = () => {
  return (
    <>
      <section>
        <div className="relative">
          <div className="container">
            <div className="relative z-40 text-white md:pt-28 h-[350px] md:h-[443px] py-12">
              <h2 className="text-2xl font-extrabold tracking-[2.4px] uppercase pb-4">
                Agri Africa 2025 Expo Registration
              </h2>
              <h1 className="text-lg font-normal leading-6">
                Use the form below to get Your free e-ticket
              </h1>
            </div>
          </div>
        </div>
        <div className="bg-Register bg-no-repeat lg:bg-center bg-cover absolute top-0 bottom-0 z-20 left-0 right-0 h-[516px] md:h-[600px]"></div>
      </section>
      <section className="bg-primary-blue">
        <div className="container">
          <ExhibitorForm />
        </div>
      </section>
      <Free_E_Ticket />
      {/* <Strategicpartners /> */}
    </>
  );
};

export default page;
