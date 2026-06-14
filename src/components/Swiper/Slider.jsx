import React from "react";
import "./Swiper.css";

export const Slide = function (StackedCarouselSlideProps) {
  const {
    data,
    dataIndex,
    isCenterSlide,
    swipeTo,
    slideIndex
  } = StackedCarouselSlideProps;


  const Component = data[dataIndex]?.Component;


  return (
    <div className="card-card w-full" draggable={false}>
      <div className={`cover fill ${isCenterSlide ? "off" : "on"}`}>
        <div
          className="card-overlay fill"
          onClick={() => {
            if (!isCenterSlide) swipeTo(slideIndex);
          }}
        />
      </div>
      <div className=" sm:ml-20 sm:w-[500px] md:ml-0  lg:min-w-[400px] xl:min-w-[900px] 2xl:min-w-[900px] ">
        {Component}
      </div>
    </div>
  );
}
