"use client";
import React from "react";
import { Swiper as SwiperCore, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./Swiper.css";

export const BannerCarousel = () => {
  return (
    <div className="mt-24 md:mt-0">
      <SwiperCore
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        loop
        className="h-[400px] w-[90%] md:h-[530px] custom-swiper-nav custom-swiper-pagination"
      >
        <SwiperSlide>
          <div className="h-378 w-full  sm:mt-[110px]  md:mt-0 flex justify-center items-center">
            <div className="h-[420px] flex-col justify-ceter w-[95%]  rounded-lg  hidden md:block bg-carouselbanner1 bg-cover bg-no-repeat"></div>
            <div className="flex md:hidden bg-Visitor-mobile bg-cover mt-[250px] absolute h-[320px] w-[90%]"></div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="h-378 w-full  sm:mt-[110px]  md:mt-0 flex justify-center items-center">
            <div className="h-[420px] flex-col justify-ceter w-[95%]  rounded-lg  hidden md:block bg-carouselbanner2 bg-cover bg-no-repeat"></div>
            <div className="flex md:hidden bg-Visitor-mobile bg-cover mt-[250px] absolute h-[300px] w-[90%]"></div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="h-378 w-full  sm:mt-[110px]  md:mt-0 flex justify-center items-center">
            <div className="h-[420px] flex-col justify-ceter w-[95%]  rounded-lg  hidden md:block bg-carouselbanner3 bg-cover bg-no-repeat"></div>
            <div className="flex md:hidden bg-Visitor-mobile bg-cover mt-[250px] absolute h-[300px] w-[90%]"></div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="h-378 w-full sm:mt-[110px]  md:mt-0 flex justify-center items-center">
            <div className="h-[420px] flex-col justify-ceter w-[95%]  rounded-lg  hidden md:block bg-carouselbanner4 bg-cover bg-no-repeat"></div>
            <div className="flex md:hidden bg-Visitor-mobile bg-cover mt-[250px] absolute h-[300px] w-[90%]"></div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="h-378 w-full sm:mt-[110px]  md:mt-0 flex justify-center items-center">
            <div className="h-[420px] flex-col justify-ceter w-[95%]  rounded-lg  hidden md:block bg-carouselbanner5 bg-cover bg-no-repeat"></div>
            <div className="flex md:hidden bg-Visitor-mobile bg-cover mt-[250px] absolute h-[300px] w-[90%]"></div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="h-378 w-full sm:mt-[110px]  md:mt-0 flex justify-center items-center">
            <div className="h-[420px] flex-col justify-ceter w-[95%]  rounded-lg  hidden md:block bg-carouselbanner6 bg-cover bg-no-repeat"></div>
            <div className="flex md:hidden bg-Visitor-mobile bg-cover mt-[250px] absolute h-[300px] w-[90%]"></div>
          </div>
        </SwiperSlide>
      </SwiperCore>
    </div>
  );
};
