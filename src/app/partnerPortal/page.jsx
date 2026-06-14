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

import { PAGEB2B } from "@/utils";
import Componnet from "./componnet";

export const metadata = {
  title: PAGEB2B,
  description: PAGEB2B,
};

const page = () => {
  return (
    <>
      
      <section className="">
          <Componnet />
      </section>
    </>
  );
};

export default page;
