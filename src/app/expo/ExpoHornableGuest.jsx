"use client";

import { Swiper, SwiperSlide } from "swiper/react";

import {
  NewsPromotionSkeleton as HornableGuestSkeleton,
  getPageContent
} from "../../utils/";

import { useEffect, useState } from "react";
import "swiper/css";
import { avatar } from "@material-tailwind/react";

export default function ExpoHornableGuest() {
  const [expoImages, setExpoImages] = useState({
    status: false,
    message: "processing .. !",
    data: []
  });
  const [expoImagesIsLoading, setExpoImageIsLoading] = useState(true);
  const [detailsPopUp, setDetailsPopUp] = useState(false);
  const [details, setDetails] = useState({});

  async function getHornableGuest() {
    const response = await getPageContent("EXPOGUEST");
    try {
      setExpoImages({
        ...response
      });
    } catch (e) {
      setExpoImages({
        ...response,
        message: "something went wrong",
        data: []
      });
    }
    console.log("-----------------")
    setExpoImageIsLoading(false);
  }

  useEffect(() => {
    getHornableGuest();
  }, []);
  // console.log(expoImages)
  return (
    <div className="flex md:gap-4 justify-between snap-x snap-mandatory overflow-x-auto scrollbar w-full">
      {expoImagesIsLoading ? (
        <HornableGuestSkeleton count={5} />
      ) : (
        <Swiper
          className="w-full"
          effect="slide"
          grabCursor={true}
          width={100}
          loop={false}
          mousewheel={true}
          spaceBetween={250}
          allowTouchMove={true}
          keyboard={{
            enabled: false
          }}
          direction="horizontal"
          pagination={{ clickable: true }}
        >
          {expoImages.status &&
            expoImages.data.map((images, index) => (
              <SwiperSlide key={index}>
                <div
                  className=" bg-white w-[300px]"
                  onClick={() => {
                    setDetailsPopUp(true);
                    setDetails(images);
                  }}
                >
                  <img
                    width={"100%"}
                    style={{ objectFit: "cover" }}
                    src={images.document}
                    alt=""
                  />
                  <div className="p-5">
                    <h5
                      className="mb-2 text-xl font-bold tracking-tight text-jade-60 dark:text-white"
                      style={{
                        fontStyle: "italic"
                      }}
                    >
                      {images.title}
                    </h5>
                    <h5
                      className=" text-base font-bold tracking-tight text-jade-60 dark:text-white"
                      style={{
                        fontStyle: "italic"
                      }}
                    >
                      {images.designation},
                    </h5>
                    <h5
                      className="mb-2 text-base font-bold tracking-tight text-jade-60 dark:text-white"
                      style={{
                        fontStyle: "italic"
                      }}
                    >
                      {images.companyName}
                    </h5>
                  </div>
                </div>
              </SwiperSlide>
            ))}
        </Swiper>
      )}
      {detailsPopUp ? (
        <div className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-70 flex justify-center items-center z-50">
          <div className="m-10 lg:my-20 lg:h-[600px] h-[500px]   bg-white lg:w-[500px] rounded-xl shadow-xl">
            <span
              className="text-black text-4xl w-full right-3 rounded-full px-2 z-50 mb-2  cursor-pointer"
              onClick={() => {
                setDetailsPopUp(false);
                setDetails({});
              }}
            >
              &times;
            </span>
            <img
              width={"50%"}
              style={{ objectFit: "cover" }}
              src={details.document}
              alt=""
              className=" justify-center flex items-center mx-auto"
            />
            <div className="lg:p-5  p-2">
              <h5 className="mb-2 lg:text-xl font-bold tracking-tight text-jade-60 dark:text-white">
                {details.title}
              </h5>
              <h5 className="mb-2 lg:text-xl font-bold tracking-tight text-jade-60 dark:text-white flex">
                {details.designation}
              </h5>
              <h5 className="mb-2 lg:text-xl font-bold tracking-tight text-jade-60 dark:text-white">
                {details.companyName}
              </h5>
              <p className="mb-3 text-sm lg:text-base font-normal text-jade-50 dark:text-gray-400">
                {details.description}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
