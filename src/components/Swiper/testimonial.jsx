import React, { useState } from "react";
import {
  StackedCarousel,
  ResponsiveContainer
} from "react-stacked-center-carousel";
import "./Swiper.css";
import { Slide } from "./Slider";
import { mushroomImg, portalSlider } from "@/assets/images";
import NextIcon from 'public/next.png'
import PrevIcon from 'public/prev.png'
import Image from 'next/image'
import { getPageContent } from "@/utils";

const data = [
  {
    Component: <div className='bg-[url("/home-slider-01.png")] duration-700 ease-in-out bg-no-repeat bg-cover py-16 px-8 md:px-14 h-[600px] flex justify-center items-center'>
      <div className="max-w-sm bg-white relative pt-14 px-6 md:px-11 pb-6 md:pb-10 ml-auto flex h-[400px] items-center justify-center">
        <div className="py-3 px-6 bg-jade-50 absolute right-0 top-0 text-white">
          <p className="text-size-15">Booth#</p>
          <span className="uppercase block lg:text-size-22 font-extrabold">
            278
          </span>
        </div>
        <div className="flex flex-col gap-y-5 md:gap-y-[22px] text-jade-80">
          <div className="flex gap-3">
            <img src={mushroomImg} width={97} height={97} alt="" />
            <div className="font-extrabold">
              <span className="text-size-26 mr-5 hollow-text-white block">
                2025
              </span>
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
    </div>,

  },
  {
    Component: <div className='bg-[url("/footer-bg.png")] duration-700 ease-in-out bg-no-repeat bg-cover py-16 px-8 md:px-14 h-[600px] flex justify-center items-center'>
      <div className="max-w-sm bg-white relative pt-14 px-6 md:px-11 pb-6 md:pb-10 ml-auto flex h-[400px] items-center justify-center">
        <div className="py-3 px-6 bg-jade-50 absolute right-0 top-0 text-white">
          <p className="text-size-15">Booth#</p>
          <span className="uppercase block lg:text-size-22 font-extrabold">
            289
          </span>
        </div>
        <div className="flex flex-col gap-y-5 md:gap-y-[22px] text-jade-80">
          <div className="flex gap-3">
            <img src={mushroomImg} width={97} height={97} alt="" />
            <div className="font-extrabold">
              <span className="text-size-26 mr-5 hollow-text-white block">
                2025
              </span>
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

  },
  {
    Component: <div className='bg-[url("/footer-bg.png")] duration-700 ease-in-out bg-no-repeat bg-cover py-16 px-8 md:px-14 h-[600px] flex justify-center items-center'>
      <div className="max-w-sm bg-white relative pt-14 px-6 md:px-11 pb-6 md:pb-10 ml-auto flex h-[400px] items-center justify-center">
        <div className="py-3 px-6 bg-jade-50 absolute right-0 top-0 text-white">
          <p className="text-size-15">Booth#</p>
          <span className="uppercase block lg:text-size-22 font-extrabold">
            204
          </span>
        </div>
        <div className="flex flex-col gap-y-5 md:gap-y-[22px] text-jade-80">
          <div className="flex gap-3">
            <img src={mushroomImg} width={97} height={97} alt="" />
            <div className="font-extrabold">
              <span className="text-size-26 mr-5 hollow-text-white block">
                2025
              </span>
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
  },

];

const TESTIMONIAL2 = () => {
 const [tastimonialCarousal, setTastimonialCarousal] = useState([]);
  async function getStackholders() {
    const response = await getPageContent("TESTIMONIAL");
    console.log(response);
    if (response.status) {
      setTastimonialCarousal(response.data);
    }
  }

  useEffect(() => {
    getStackholders();
  }, []);

  const ref = React.useRef(StackedCarousel);
  return (
    <div className="card ">
      <div style={{ width: "100%", position: "relative" }}>
        <ResponsiveContainer
          carouselRef={ref}
          render={(width, carouselRef) => {
            let currentVisibleSlide = 5;
            if (width <= 1280) currentVisibleSlide = 3;
            if (width <= 720) currentVisibleSlide = 1;
            return (
              <StackedCarousel
                ref={carouselRef}
                slideComponent={Slide}
                slideWidth={typeof window !== 'undefined' && window.innerWidth > 450 ? 870 : 450}
                carouselWidth={width}
                data={data}
                maxVisibleSlide={5}
                customScales={[1, 0.85, 0.7, 0.55]}
                transitionTime={typeof window !== 'undefined' && window.innerWidth > 450 ? 870 : 450}
                currentVisibleSlide={currentVisibleSlide}
              />
            );
          }}
        />
        <div
          className="card-button left z-30"
          onClick={() => ref.current?.goBack()}
        >

          <Image src={PrevIcon} />

        </div>
        <div
          className="card-button right z-30"
          onClick={() => ref.current?.goNext()}
        >
          <Image src={NextIcon} />
        </div>
      </div>
    </div>
  );
};

export default TESTIMONIAL2;
