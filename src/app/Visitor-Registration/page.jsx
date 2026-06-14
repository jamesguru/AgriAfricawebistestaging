import React from "react";
import Book_stand from "@/components/Book_stand/Book_stand";
import { PAGEVISITORS, getInterest } from "@/utils";
import VisitorForm from "./VisitorForm";

export const metadata = {
  title: PAGEVISITORS,
  description: PAGEVISITORS,
}
const Visitor = async () => {

  return (
    <>
      <section>
        <div className="relative">
          <div className="container">
            <div className="relative z-40 text-white md:pt-28 h-[300px] md:h-[443px] py-12">
              {/* <h2 className="text-2xl font-extrabold tracking-[2.4px] uppercase pb-4">
                Agri Africa 2025 Expo Registration
              </h2>
              <h1 className="text-lg font-normal leading-6">
                Use the form below to get Your free e-ticket
              </h1> */}
            </div>
          </div>
        </div>
        <div className="block md:hidden bg-Visitor-mobile bg-cover absolute top-0 z-20 left-0 right-0 h-[320px]"></div>
        <div className="hidden md:block bg-Visitor mt-14 bg-cover absolute top-0 bottom-0 z-20 left-0 right-0 h-[516px] md:h-[450px]"></div>
      </section>
      <section className="bg-primary-orange mt-3 md:mt-0">
        <div className="container md:mt-6">
          <VisitorForm />
        </div>
      </section>
      <Book_stand />
    </>
  );
};

export default Visitor;
