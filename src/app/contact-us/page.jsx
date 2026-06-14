import React from "react";
import Link from "next/link";
import { GreenButton } from "@/components/Buttons/Buttons";
import { TabCarousel } from "../components/Tabs/TabLists/TablistComponents";
import Aboutaccordion from "@/components/Accordian/Accordian";
import {
  Gallery1,
  Gallery2,
  Gallery3,
  Gallery4,
  Gallery5,
  Gallery6,
  Gallery7,
  AboutExpo,
} from "@/assets/images";

import { PAGECONTACTUS } from '@/utils'
import ContactUsForm  from "./ContactUsForm"

export const metadata = {
  title: PAGECONTACTUS,
  description: PAGECONTACTUS,
}

const page = () => {
  return (
    <>
      <section>
        <div className="relative">
          <div className="container">
            <div className="relative z-40 text-white max-w-xl md:pb-0 py-20 md:pt-28 h-[350px] md:h-[443px]">
              <h2 className="text-2xl font-extrabold tracking-[1.2px] uppercase pb-4">
                Cultivating Success in Africa’s Agricultural
              </h2>
              <h1 className="text-lg font-normal leading-6">
                Our mission is to empower farmers and delight consumers by
                transforming how food is grown, delivered, and enjoyed.
              </h1>
            </div>
          </div>
        </div>
        <div className="md:bg-expo-bg bg-no-repeat lg:bg-center bg-cover bg-Aboutus absolute top-0 bottom-0 z-20 left-0 right-0 lg:h-[600px] md:h-[586px] h-[516px]"></div>
      </section>
      <section className="bg-primary-blue">
        <div className="container">
            <ContactUsForm />
        </div>
      </section>
    </>
  );
};

export default page;
