"use client";
import React, { useEffect, useState } from "react";
import {
  StackedCarousel,
  ResponsiveContainer,
} from "react-stacked-center-carousel";
import "./Swiper.css";
import { Slider } from "./ReviewSlider";
import { mushroomImg, portalSlider } from "@/assets/images";
import NextIcon from "public/next.png";
import PrevIcon from "public/prev.png";
import Image from "next/image";
import { getPageContent } from "@/utils";

const Swiper = () => {
  const [tastimonialCarousal, setTastimonialCarousal] = useState([]);
  async function getStackholders() {
    const response = await getPageContent("TESTIMONIAL");
    console.log(response);
    if (response.status) {
      let data = response.data;
      while (data.length < 3 && data.length !==0) {
        data = data.concat(data);
      }
      setTastimonialCarousal(data);
    }
  }

  useEffect(() => { 
    getStackholders();
  }, []);


  console.log(tastimonialCarousal);
  const ref = React.useRef(StackedCarousel);
  return (
    <>
    {tastimonialCarousal.length > 0 &&
    <div className="card ">
      <h2 className="text-size-26 font-extrabold text-jade-50 text-center ">
          Our happy stakeholders
        </h2>
      <div style={{ width: "100%", position: "relative" , height : "100%" }}>
        <ResponsiveContainer
          carouselRef={ref}
          render={(width, carouselRef) => {
            // Calculate currentVisibleSlide based on your logic
            let currentVisibleSlide = 5;
            if (width <= 1280) currentVisibleSlide = 3;
            if (width <= 720) currentVisibleSlide = 1;

            // Adjust maxVisibleSlide to meet your condition
            const maxVisibleSlide = Math.max(currentVisibleSlide * 2 - 1 , 5) ;

            return (
              <StackedCarousel
                ref={carouselRef}
                slideComponent={Slider}
                slideWidth={
                  typeof window !== "undefined" && window.innerWidth > 1300 ? 900 : 450 
                }
                carouselWidth={width}
                data={tastimonialCarousal}
                maxVisibleSlide={5}
                customScales={[1, 0.85, 0.7, 0.55]}
                height={500}
                transitionTime={
                  typeof window !== "undefined" && window.innerWidth > 1300 ? 900 : 450 
                }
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
    </div>}
    </>
  );
};

export default Swiper;
