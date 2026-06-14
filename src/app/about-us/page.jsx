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
import LinkWrapper from "./LinksWrapper";
import Opportunities from "./Opportunities";

import { PAGEABOUTUS } from "@/utils";
import Testimonials from "../../components/Carousel/ReviewCarousel";

export const metadata = {
  title: PAGEABOUTUS,
  description: PAGEABOUTUS,
};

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
        <div className="bg-Aboutus-sm md:bg-Aboutus bg-no-repeat lg:bg-center bg-cover bg-Aboutus absolute top-0 bottom-0 z-20 left-0 right-0 lg:h-[600px] md:h-[586px] h-[450px]"></div>
      </section>
      <section className="bg-[#f7f7f7] md:block hidden sticky top-0 z-50">
        <div className="container">
          <LinkWrapper />
        </div>
      </section>
      <section>
        <div className="container">
          <div className="text-center md:pt-[60px] pb-11">
            <p className="md:text-base text-sm text-black md:px-24 px-5 md:mt-0 ">
              We are bringing a new mindset to entire value chains to unlock
              value for businesses, investors, accelerators, government, and
              non-government entities as well as the end consumer.
            </p>
            <GreenButton pathName={"/"} className="px-[14px] py-2 mt-5">
              See how we partner
            </GreenButton>
          </div>
        </div>
      </section>
      <section id="opportunities" className="scroll-mt-28">
        <div className="container">
          <div className="md:pb-16 pb-4">
            <p className="md:text-sm text-xs md:tracking-[1.4px] tracking-[1.2px] uppercase text-jade-50 md:pb-[18px] pb-3 font-light text-center">
              Opportunities
            </p>
            <h2 className="md:text-size-32 text-size-22 font-extrabold text-jade-50 md:pb-[18px] pb-3 text-center">
              Where many see challenges, we see fallow ground.
            </h2>
            <p className="text-black text-center md:text-base text-sm font-normal leading-normal">
              For too long, farming has rarely been perceived as an empowering
              or aspirational vocation. Yet, true wealth is locked in the
              African soil. At Agri-Africa, we are determined to rewrite this
              narrative.
            </p>
            <Opportunities />
          </div>
        </div>
      </section>
      <section id="innovations" className="scroll-mt-28 ">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:mx-5 mx-[17px]">
          <div className="grid gap-4 mx-auto">
            <div className="relative group truncate">
              <img
                width={500}
                height={500}
                className="h-full max-w-full "
                src={Gallery1}
                alt=""
              />
              <div
                className="absolute p-9 bottom-0 2xl:translate-y-[129px] 
               md:translate-y-[143px] translate-y-[120px] group-hover:translate-y-0 duration-300 ease-in "
              >
                <p className="text-[28px] font-bold text-white leading-10 max-w-[200px] whitespace-break-spaces">
                  Cultivating wealth by transforming value chains.
                </p>
                <p className="text-white text-base py-4 max-w-xs whitespace-break-spaces">
                  Africa is the world’s fastest growing continent. So, there is
                  a ready market for years to come.
                </p>
              </div>
            </div>
          </div>
          <div className="grid gap-4 mx-auto">
            <div>
              <img
                width={500}
                height={500}
                className="h-auto max-w-full md:block hidden"
                src={Gallery2}
                alt=""
              />
            </div>
            <div className="relative group truncate">
              <img
                width={500}
                height={500}
                className="h-full max-w-full "
                src={Gallery3}
                alt=""
              />
              <div
                className="absolute p-10 bottom-0 2xl:translate-y-[129px] 
               md:translate-y-[143px] translate-y-[120px] group-hover:translate-y-0 duration-300 ease-in "
              >
                <p className="text-[28px] font-bold text-white leading-10 max-w-[250px] whitespace-break-spaces">
                  Introducing new ideas
                </p>
                <p className="text-white text-base py-4 max-w[320px] whitespace-break-spaces">
                  Africa is the world’s fastest growing continent. So, there is
                  a ready market for years to come.
                </p>
              </div>
            </div>
          </div>
          <div className="grid gap-4 mx-auto">
            <div className="relative group truncate">
              <img
                width={500}
                className="h-full  max-w-full "
                src={Gallery4}
                alt=""
              />
              <div
                className="absolute p-8 lg:p-9 bottom-0 2xl:translate-y-[129px] 
               md:translate-y-[143px] translate-y-[120px] group-hover:translate-y-0 duration-300 ease-in "
              >
                {" "}
                <p className="text-[28px] font-bold text-white leading-10 max-w-[250px] whitespace-break-spaces">
                  Introducing new practices
                </p>
                <p className="text-white text-base py-4 max-w-[320px] whitespace-break-spaces">
                  Africa is the world’s fastest growing continent. So, there is
                  a ready market for years to come.
                </p>
              </div>
            </div>
            <div>
              <img
                width={500}
                height={500}
                className="h-full max-w-full  md:block hidden"
                src={Gallery5}
                alt=""
              />
            </div>
          </div>
          <div className="grid gap-4 mx-auto">
            <div>
              <img
                width={500}
                height={500}
                className="h-full max-w-full  md:block hidden"
                src={Gallery6}
                alt=""
              />
            </div>
            <div className="relative group truncate">
              <img
                width={500}
                height={500}
                className="h-full  max-w-full "
                src={Gallery7}
                alt=""
              />
              <div
                className="absolute p-9 bottom-0 2xl:translate-y-[126px] 
               md:translate-y-[140px] translate-y-[120px] group-hover:translate-y-0 duration-300 ease-in "
              >
                {" "}
                <p className="text-[28px] font-bold text-white leading-10 max-w-[250px] whitespace-break-spaces">
                  Introducing new markets
                </p>
                <p className="text-white text-base py-4 max-w-[320px] whitespace-break-spaces">
                  Africa is the world’s fastest growing continent. So, there is
                  a ready market for years to come.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="md:py-20 py-8">
        <div className="container">
          <div className="grid md:grid-cols-2 grid-cols-1 items-center">
            <div>
              <h2 className="md:text-4xl text-size-26 font-bold text-jade-90 md:leading-[50px] leading-[36px] max-w-md">
                We are a{" "}
                <span className="text-jade-50">
                  <i>movement</i>
                </span>{" "}
                that{" "}
                <span className="text-jade-50">
                  <i>enriches lives</i>
                </span>{" "}
                by{" "}
                <span className="text-jade-50">
                  <i>transforming</i>
                </span>{" "}
                Africa’s highest-employing{" "}
                <span className="text-jade-50">economic </span>
                activity.
              </h2>
              <GreenButton
                pathName={"/"}
                className="px-5 py-3 md:mt-9 mt-6 inline-flex gap-3 items-center"
              >
                Agri Africa Expo and Conference
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="-rotate-90"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M4.29289 6.79289C4.68342 6.40237 5.31658 6.40237 5.70711 6.79289L10 11.0858L14.2929 6.79289C14.6834 6.40237 15.3166 6.40237 15.7071 6.79289C16.0976 7.18342 16.0976 7.81658 15.7071 8.20711L10.7071 13.2071C10.3166 13.5976 9.68342 13.5976 9.29289 13.2071L4.29289 8.20711C3.90237 7.81658 3.90237 7.18342 4.29289 6.79289Z"
                    fill="white"
                  />
                </svg>
              </GreenButton>
            </div>
            <div className="md:block hidden">
              <img src={AboutExpo} alt="welcome image" />
            </div>
          </div>
        </div>
      </section>
      <section id="our-services" className="bg-black/5 scroll-mt-11">
        <div className="container">
          <div className="py-20">
            <Aboutaccordion />
          </div>
        </div>
      </section>
      <section className="flex flex-col pt-20 ">
        
        <Testimonials />
      </section>
    </>
  );
};

export default page;
