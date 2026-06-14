import React from "react";
import "./Swiper.css";

export const Slider = React.memo(function (StackedCarouselSlideProps) {
  const { data, dataIndex, isCenterSlide, swipeTo, slideIndex } =
    StackedCarouselSlideProps;

    const dataReview = data?.map((x, i) => (
     <div
        key={i}
        className=" sm:ml-20 sm:w-[500px] md:ml-0  lg:min-w-[400px] xl:min-w-[900px] 2xl:min-w-[900px] px-6  lg:py-12"
      >
        <div className=" flex-col flex justify-center lg:min-w-[400px] xl:min-w-[400px] 2xl:min-w-[400px] bg-white shadow-2xl lg:p-14">
          <div className="flex flex-col justify-center gap-2 items-center ">
            <img
              src={x?.document}
              alt="image 1"
              className="h-24 w-24 object-cover justify-center flex rounded-full "
            />
            <div className="flex flex-col px-10">
              <p className="text-xl font-serif mb-3 text-center slider-title ">
                {x?.title}
              </p>
              <p className="text-center">{x?.description}</p>
            </div>
          </div>
        </div>
      </div>
    ))

  let Component = dataReview[dataIndex];

  console.log(dataReview)
console.log(Component)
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
      <div className=" sm:ml-20 sm:w-[500px] md:ml-0 h-[400px] lg:min-w-[400px] xl:min-w-[600px] 2xl:min-w-[900px]  ">
        {Component}
      </div>
    </div>
  );
});
