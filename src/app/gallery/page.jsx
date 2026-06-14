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

import { PAGEGALLERY } from "@/utils";
import Blogcard from "./galleryCard";
import BlogCardWrapper from "./galleryWrapper";
import { BLOG_SLICE_CONTENT } from "../../utils";

export const metadata = {
  title: PAGEGALLERY,
  description: PAGEGALLERY,
};

const page = () => {
  return (
    <>
      <section>
        <div className="bg-green-600 bg-no-repeat lg:bg-center bg-cover absolute top-0 bottom-0 z-20 left-0 right-0 h-[170px]"></div>
      </section>
      <section className="">
        <div className=" flex">
          <BlogCardWrapper slice={BLOG_SLICE_CONTENT} limit={4} />
        </div>
      </section>
    </>
  );
};

export default page;
