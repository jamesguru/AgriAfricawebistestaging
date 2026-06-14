import React, { useEffect, useState } from "react";
import { Swiper as SwiperCore, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./Swiper.css";

const Swiper = ({ slides }) => {
  return (
    <div>
      <SwiperCore
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        loop
        className={`h-[600px] ${
          slides.length > 1 && "custom-swiper-nav"
        } custom-swiper-pagination`}
      >
        {slides.map((slide, idx) => (
          <SwiperSlide key={idx}>
            <div
              className={` bg-no-repeat bg-cover py-16 px-8 md:px-14 h-[500px] flex justify-center items-center`}
              style={{ backgroundImage: `url('${slide.backgroundUrl}')` }}
            >
              <div className="max-w-sm bg-white relative pt-14 px-6 md:px-11 pb-6 md:pb-10 ml-auto flex max-h[400px]:  md:max-h-[405px]  justify-center">
                <div
                  className={`py-3 px-6 bg-jade-50 absolute right-0 top-0 text-white`}
                >
                  <p className="text-size-15">Booth#</p>
                  <span className="uppercase block lg:text-size-22 font-extrabold">
                    {slide?.boothNumber}
                  </span>
                </div>
                <div className="flex flex-col gap-y-5 md:gap-y-[22px] text-jade-80">
                  <div className="flex gap-3">
                    <img
                      src={slide?.logoUrl}
                      className="max-w-[70px] md:max-w-[97px]"
                      alt=""
                    />
                    <div className="font-extrabold">
                      {/* <span className="text-size-26 mr-5 hollow-text-white block">
                          2025
                        </span> */}
                      <p className="text-[13px] md:text-base ">
                        {slide?.companyName} {slide?.slogan}
                      </p>
                    </div>
                  </div>
                  <p className="text-[13px] md:text-base overflow-hidden">
                    {slide?.description}
                  </p>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </SwiperCore>
    </div>
  );
};

export default Swiper;
