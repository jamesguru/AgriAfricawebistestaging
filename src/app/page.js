// "use client";
import { Welcome } from "@/assets/images";
import {
  GreenButton,
  WhiteBlackbtn,
  WhiteButton,
} from "@/components/Buttons/Buttons";
import { CarouselThree, CarouselTwo } from "@/components/Carousel/Carousel";
import { RouteSelect } from "@/utils";
import Link from "next/link";
import HomeWrapper from "@/components/Home/HomeWrapper";
import { PAGEHOME } from "@/utils";
import { Suspense } from "react";
import {
  ButtonGreenWrapper,
  ButtonWrapper,
  UpdateBlogsWrapper,
} from "./components/global/HomePageWrapper";
import { BannerCarousel } from "@/components/Home/HomeCarouselBanner/BannerCarousel";

export const metadata = {
  title: PAGEHOME,
  description: PAGEHOME,
};

export default function Home() {
  return (
    <>
      <Suspense>
        <section className="pb-28 h-[630px]">
          <div className="relative">
            <div className="container">
              <div className="text-white flex gap-10 flex-col md:flex-row items-center md:items-start justify-between pt-12">
                <div className="max-w-lg md:mt-20 z-40 w-2/3 mr-auto">
                  <h1 className="text-size-32 lg:text-5xl max-w-xs font-bold md:leading-snug leading-10">
                    Cultivating Success in Africa
                  </h1>
                  <p className="text-base lg:text-size-26 md:leading-9 leading-normal font-semibold md:mt-5 mt-6">
                    Agri-Africa is Transforming how Food is Grown, Delivered and
                    Enjoyed
                  </p>
                  {/* <div>
                    <div className="flex flex-wrap items-start justify-start gap-4 xs:gap-9 md:mt-5 mt-6">
                      <div className="group relative uppercase">
                        <span className="bg-moss-50 text-xs flex items-center justify-between gap-2 px-[14px] py-2 cursor-pointer tracking-[1.5px]">
                          Join the Movement
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M4.29289 6.79289C4.68342 6.40237 5.31658 6.40237 5.70711 6.79289L10 11.0858L14.2929 6.79289C14.6834 6.40237 15.3166 6.40237 15.7071 6.79289C16.0976 7.18342 16.0976 7.81658 15.7071 8.20711L10.7071 13.2071C10.3166 13.5976 9.68342 13.5976 9.29289 13.2071L4.29289 8.20711C3.90237 7.81658 3.90237 7.18342 4.29289 6.79289Z"
                              fill="white"
                            />
                          </svg>
                        </span>
                        <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] overflow-hidden duration-300 text-xs uppercase tracking-[1.5px] text-center">
                          <div className="min-h-0 flex flex-col gap-1">
                            <Link
                              href={RouteSelect.expo.page}
                              className={`px-[14px] py-2.5 bg-jade-60 rounded-sm mt-2.5`}
                            >
                              2025 Expo Exhibitor
                            </Link>
                            <Link
                              href={"/"}
                              className={`px-[14px] py-2.5 bg-jade-60 rounded-sm`}
                            >
                              Trade Portal
                            </Link>
                          </div>
                        </div>
                      </div>
                      <WhiteButton
                        className="px-[14px] py-2 tracking-[1.1px] md:w-auto w-fit-content whitespace-nowrap text-xs"
                        pathName={"/partnerPortal"}
                      >
                        Support the movement
                      </WhiteButton>
                    </div>
                  </div> */}
                </div>
                {/* <UpdateBlogsWrapper /> */}

                {/* banners insted of update section */}
                {/* for desktop */}
                <div className="max-w-2xl mt-[90px] h-[266px] flex-col justify-start w-full items-start pt-7  rounded-lg  z-30 hidden md:block">
                  <img
                    src="/carousel/homepage.jpg" // or import if using Next.js
                    alt="Agricultural Expo Banner"
                    className="w-full h-auto object-cover rounded-lg"
                  />
                  <div className="grid gap-x-9 my-0 md:grid-cols-2">
                    <WhiteButton
                      pathName={RouteSelect.exhibitors.register}
                      className="py-3 px-5 mt-4 border !text-md text-center text-white hover:!text-white"
                    >
                      Register To Exhibit
                    </WhiteButton>
                    <GreenButton
                      pathName={RouteSelect.visitor.register}
                      className="hover:!bg-moss-50 !bg-moss-60 border hover:!border-moss-50 !border-moss-60 py-3 px-5 mt-4 text-center !text-md"
                    >
                      Register To Visit
                    </GreenButton>
                  </div>
                </div>

                {/* for mobile */}
                <div className="max-w-2xl mt-[20px] h-[266px] flex-col justify-start w-full items-start md:py-10 py-7 px-6 rounded-lg  z-30 block md:hidden">
                  <img
                    src="/carousel/homepage.jpg" // or import if using Next.js
                    alt="Agricultural Expo Banner"
                    className="w-full h-auto object-contain rounded-lg"
                  />
                  <div className="grid gap-x-9 my-0 md:grid-cols-2">
                    <WhiteButton
                      pathName={RouteSelect.exhibitors.register}
                      className="py-3 px-5 mt-4 border !text-sm text-center text-white hover:!text-white"
                    >
                      Register To Exhibit
                    </WhiteButton>
                    <GreenButton
                      pathName={RouteSelect.visitor.register}
                      className="hover:bg-moss-50 bg-moss-60 border hover:border-moss-50 border-moss-60 py-3 px-5 mt-4 text-center !text-sm"
                    >
                      Register To Visit
                    </GreenButton>
                  </div>
                </div>
                {/*end of banners insted of update section */}
              </div>
            </div>
          </div>
          <div className="bg-right bg-agriImage-xs bg-agriImage-sm  md:bg-agriImage  bg-no-repeat lg:bg-center bg-cover absolute top-0 bottom-0 z-20 left-0 right-0 h-[810px]"></div>
        </section>

        <BannerCarousel />

        <section className=" md:mt-28">
          <div className="container">
            <div className="grid md:grid-cols-2 grid-cols-1">
              <div className="lg:mt-[-90px] md:mt-[-50px]">
                <p className="md:text-sm text-xs md:tracking-[1.4px] tracking-[1.2px] uppercase text-jade-50 pb-3 font-light">
                  Welcome to Agri Africa
                </p>
                <h2 className="md:text-size-32 text-size-22 font-extrabold text-jade-50 md:leading-10 leading-8 md:pb-8 pb-6 lg:w-[490px]">
                  We are a movement that <i>enriches lives</i> by{" "}
                  <i>transforming</i> Africa’s highest-employing{" "}
                  <i>economic activity</i>.
                </h2>
                <p className="md:pb-8 pb-6 text-black md:text-base text-sm">
                  Step into the Agri-Africa events, where the dream of
                  transforming agriculture in Africa becomes a reality. Join us
                  in this dynamic showcase of collaboration, innovation, and
                  boundless potential, as we unite farmers, agribusinesses, and
                  technology to cultivate a sustainable future for Africa.
                </p>
                <div className="sm:flex sm:gap-4">
                  <ButtonGreenWrapper type="aboutUs" />
                  <ButtonWrapper type="expo" label={"AGRI-AFRICA EVENTS"} />
                </div>
              </div>
              <div className="md:mt-2 mt-7">
                <img src={Welcome} alt="welcome image" />
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="container">
            <div className="md:mt-16 mt-11">
              <h2 className="md:text-size-32 text-size-22 max-w-md font-extrabold text-jade-50 md:leading-[42px] leading-8">
                Africa’s most serious Agricultural Trade Expo
              </h2>
              <p className="md:text-size-26 text-base md:mt-5 mt-[22px] text-black">
                Serious deals. Serious Transformation. Serious Inspiration
              </p>
              <div className="md:flex lg:pl-10 lg:gap-16 md:gap-6 mt-8 text-lg ">
                <div className="bg-attend-sm lg:bg-attend-lg bg-cover px-6 pt-11 pb-9 md:py-11 md:px-14 max-w-xl w-full ">
                  <h3 className="text-jade-50 font-extrabold uppercase flex md:flex-row flex-col flex-wrap md:gap-y-3 md:leading-10 leading-8">
                    <span className="text-size-32 md:mr-5 hollow-text-og">
                      2025
                    </span>
                    AFRICA INTERNARTIONAL AGRICULTURAL EXPO{" "}
                  </h3>
                  <h4 className="font-extrabold md:text-[22px] text-base md:mt-5 mt-3 leading-10 text-jade-90">
                    Interested in <br />
                    <span className="text-4xl font-normal uppercase inline-block md:mt-4 mt-0 tracking-[3.2px]">
                      attending?
                    </span>
                  </h4>
                  <GreenButton
                    pathName={RouteSelect.visitor.register}
                    className="px-5 py-[14px] mt-8"
                  >
                    Get Your Free badge
                  </GreenButton>
                  {/* <HomeWrapper /> */}
                </div>
                <div className="bg-excibit-sm lg:bg-excibit-lg bg-cover px-6 pt-11 pb-9 md:py-11 md:px-14 max-w-xl w-full text-white mt-8 md:mt-0">
                  <h3 className="font-extrabold uppercase flex md:flex-row flex-col flex-wrap md:gap-y-3 md:leading-10 leading-8">
                    <span className="text-size-32 md:mr-5 hollow-text-bl">
                      2025
                    </span>
                    AFRICA INTERNARTIONAL AGRICULTURAL EXPO{" "}
                  </h3>
                  <h4 className="font-extrabold md:text-[22px] text-base  md:mt-5 mt-3 leading-10">
                    Interested in <br />
                    <span className="text-4xl font-normal uppercase inline-block md:mt-4 mt-0 tracking-[3.2px]">
                      Exhibiting?
                    </span>
                  </h4>
                  <GreenButton
                    pathName={RouteSelect.exhibitors.register}
                    className="px-5 py-[14px] mt-8"
                  >
                    Book Your stand
                  </GreenButton>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section>
          <CarouselThree />
          <div className="bg-black/5">
            <div className="container">
              <div className="py-20 slider-sec">
                <CarouselTwo />
              </div>
            </div>
          </div>
        </section>
      </Suspense>
    </>
  );
}
