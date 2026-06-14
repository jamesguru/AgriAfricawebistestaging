"use client";
import { Carousel } from "flowbite-react";
import { mushroomImg, portalSlider } from "@/assets/images";
import { GreenButton } from "../Buttons/Buttons";
import Swiper from "../../components/Swiper/Swiper";
import {
  Navigation,
  Pagination,
  Scrollbar,
  A11y,
  EffectCoverflow,
} from "swiper/modules";

import "./Carousel.css";
import { useEffect, useState } from "react";
import { getBoothCarouselList } from "@/utils";

export const CarouselOne = () => {
  return (
    <>
      <Carousel
        rightControl={
          <svg
            className="h-9 sm:h-16 w-9 sm:w-16 translate-x-4 sm:translate-x-0"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M25.2524 14.5858C26.0335 13.8047 27.2998 13.8047 28.0808 14.5858L44.0808 30.5858C44.4559 30.9609 44.6666 31.4696 44.6666 32C44.6666 32.5304 44.4559 33.0391 44.0808 33.4142L28.0808 49.4142C27.2998 50.1953 26.0335 50.1953 25.2524 49.4142C24.4714 48.6332 24.4714 47.3668 25.2524 46.5858L39.8382 32L25.2524 17.4142C24.4714 16.6332 24.4714 15.3668 25.2524 14.5858Z"
              className="fill-white sm:fill-[#576066]"
            />
          </svg>
        }
        leftControl={
          <svg
            className="h-9 sm:h-16 w-9 sm:w-16 -translate-x-4 sm:translate-x-0"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M38.7475 14.5858C39.5285 15.3668 39.5285 16.6332 38.7475 17.4142L24.1617 32L38.7475 46.5858C39.5285 47.3668 39.5285 48.6332 38.7475 49.4142C37.9664 50.1953 36.7001 50.1953 35.919 49.4142L19.919 33.4142C19.138 32.6332 19.138 31.3668 19.919 30.5858L35.919 14.5858C36.7001 13.8047 37.9664 13.8047 38.7475 14.5858Z"
              className="fill-white sm:fill-[#576066]"
            />
          </svg>
        }
        className="[&>*]:rounded-none slide-modifier scroll-auto"
      >
        <div className='bg-[url("/home-slider-01.png")] duration-700 ease-in-out bg-no-repeat bg-cover py-16 px-8 md:px-14'>
          <div className="max-w-sm bg-white relative pt-14 px-6 md:px-11 pb-6 md:pb-10 ml-auto">
            <div className="py-3 px-6 bg-jade-50 absolute right-0 top-0 text-white">
              14-17{" "}
              <span className="uppercase block text-size-22 font-extrabold">
                Oct
              </span>
            </div>
            <div className="flex flex-col gap-y-5 md:gap-y-[22px] text-jade-80">
              <div className="flex gap-3">
                <img src={mushroomImg} width={97} height={97} alt="" />
                <div className="font-extrabold">
                  {/* <span className="text-size-26 mr-5 hollow-text-white block">
                    2025
                  </span> */}
                  <p className="text-[13px] md:text-base">
                    Organic Mushroom Expo Nairobi
                  </p>
                </div>
              </div>
              <p className="text-[13px] md:text-base">
                Immerse Yourself in workshops led by mushroom experts, indulge
                in delectable organic treats, and explore eco-friendly practices
                that will inspire a greener future.
              </p>
            </div>
          </div>
        </div>
        <div className='bg-[url("/agricultural-tractor.png")] duration-700 ease-in-out bg-no-repeat bg-cover py-16 px-8 md:px-14'>
          <div className="max-w-sm bg-white relative pt-14 px-6 md:px-11 pb-6 md:pb-10 ml-auto">
            <div className="py-3 px-6 bg-jade-50 absolute right-0 top-0 text-white">
              14-17{" "}
              <span className="uppercase block text-size-22 font-extrabold">
                Oct
              </span>
            </div>
            <div className="flex flex-col gap-y-5 md:gap-y-[22px] text-jade-80">
              <div className="flex gap-3">
                <img src={mushroomImg} width={97} height={97} alt="" />
                <div className="font-extrabold">
                  {/* <span className="text-size-26 mr-5 hollow-text-white block">
                    2025
                  </span> */}
                  <p className="text-[13px] md:text-base">
                    Organic Mushroom Expo Nairobi
                  </p>
                </div>
              </div>
              <p className="text-[13px] md:text-base">
                Immerse Yourself in workshops led by mushroom experts, indulge
                in delectable organic treats, and explore eco-friendly practices
                that will inspire a greener future.
              </p>
            </div>
          </div>
        </div>
        <div className='bg-[url("/footer-bg.png")] duration-700 ease-in-out bg-no-repeat bg-cover py-16 px-8 md:px-14'>
          <div className="max-w-sm bg-white relative pt-14 px-6 md:px-11 pb-6 md:pb-10 ml-auto">
            <div className="py-3 px-6 bg-jade-50 absolute right-0 top-0 text-white">
              14-17{" "}
              <span className="uppercase block text-size-22 font-extrabold">
                Oct
              </span>
            </div>
            <div className="flex flex-col gap-y-5 md:gap-y-[22px] text-jade-80">
              <div className="flex gap-3">
                <img src={mushroomImg} width={97} height={97} alt="" />
                <div className="font-extrabold">
                  {/* <span className="text-size-26 mr-5 hollow-text-white block">
                    2025
                  </span> */}
                  <p className="text-[13px] md:text-base">
                    Organic Mushroom Expo Nairobi
                  </p>
                </div>
              </div>
              <p className="text-[13px] md:text-base">
                Immerse Yourself in workshops led by mushroom experts, indulge
                in delectable organic treats, and explore eco-friendly practices
                that will inspire a greener future.
              </p>
            </div>
          </div>
        </div>
      </Carousel>
    </>
  );
};

export const CarouselTwo = () => {
  return (
    <>
      <div className="md:flex gap-10 justify-between">
        <div className="text-jade-80 max-w-md md:max-w-xs lg:max-w-md mx-auto">
          <h3 className="text-xs md:text-sm text-jade-50 uppercase">
            Agri-Africa Portal
          </h3>
          <h4 className="text-size-22 md:text-size-32 font-bold mt-3">
            Cultivating Prosperity, Uniting Visions, and Empowering Agricultural
          </h4>
          <p className="text-sm md:text-base mt-5 md:mt-9">
            Support the movement to create sustainable wealth and elevate
            agriculture to new heights. Let’s cultivate success together.
          </p>
          <button
            className={`bg-moss-50 hover:bg-moss-60 border my-4  p-3 font-bold border-moss-50 hover:border-moss-60 flex items-center gap-2 text-base text-center text-white`}
            onClick={() => {
              const url = "https://agriexpo.africa/partnerPortal";
              window.open(url, "_blank", "noopener,noreferrer");
            }}
          >
            Learn More
          </button>
        </div>

        <div className="h-[380px] max-w-2xl hidden md:block [&>*]:rounded-none custom-bottom-nav">
          <img src={portalSlider} alt="" width={"80%"} />
        </div>

        {/* <Carousel
                    rightControl={
                        <svg
                            className="h-9 sm:h-16 w-9 sm:w-16 translate-x-4 sm:translate-x-0"
                            viewBox="0 0 64 64"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M25.2524 14.5858C26.0335 13.8047 27.2998 13.8047 28.0808 14.5858L44.0808 30.5858C44.4559 30.9609 44.6666 31.4696 44.6666 32C44.6666 32.5304 44.4559 33.0391 44.0808 33.4142L28.0808 49.4142C27.2998 50.1953 26.0335 50.1953 25.2524 49.4142C24.4714 48.6332 24.4714 47.3668 25.2524 46.5858L39.8382 32L25.2524 17.4142C24.4714 16.6332 24.4714 15.3668 25.2524 14.5858Z"
                                className="fill-white"
                            />
                        </svg>
                    }
                    leftControl={
                        <svg
                            className="h-9 sm:h-16 w-9 sm:w-16 -translate-x-4 sm:translate-x-0"
                            viewBox="0 0 64 64"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M38.7475 14.5858C39.5285 15.3668 39.5285 16.6332 38.7475 17.4142L24.1617 32L38.7475 46.5858C39.5285 47.3668 39.5285 48.6332 38.7475 49.4142C37.9664 50.1953 36.7001 50.1953 35.919 49.4142L19.919 33.4142C19.138 32.6332 19.138 31.3668 19.919 30.5858L35.919 14.5858C36.7001 13.8047 37.9664 13.8047 38.7475 14.5858Z"
                                className="fill-white"
                            />
                        </svg>
                    }
                    className="h-[380px] max-w-2xl hidden md:block [&>*]:rounded-none custom-bottom-nav">

                    <div>
                        <img
                            src={portalSlider}
                            alt=""
                            width={"100%"}
                        />
                    </div>
                    <div>
                        <img
                            src={portalSlider}
                            alt=""
                            width={"100%"}
                        />
                    </div>
                    <div>
                        <img
                            src={portalSlider}
                            alt=""
                            width={"100%"}
                        />
                    </div>
                </Carousel> */}
      </div>
    </>
  );
};

export const CarouselThree = () => {
  const [slides, setSlides] = useState([]);

  const getSlides = async () => {
    const res = await getBoothCarouselList();
    const data = res.data;
    console.log("Slides", data);
    if (data?.length > 0) {
      setSlides(data);
    }
  };
  useEffect(() => {
    getSlides();
  }, []);

  if (slides.length > 0) {
    return (
      <div className="md:mt-20 mt-8">
        <div className="h-[490px] md:h-[600px] px-4 md:px-12 mx-auto mb-28">
          <Swiper slides={slides} />
        </div>
      </div>
    );
  } else {
    return <div className="md:mt-20 mt-8"></div>;
  }
};
