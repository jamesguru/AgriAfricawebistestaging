import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "./demo.css";

export default function Demo({ items }) {
  return (
    <>
      <div className="swiper-container  mx-auto sm:max-w-lg  md:max-w-[500px] lg:max-w-none lg:w-auto xl:max-w-screen-xl 2xl:max-w-full flex justify-center ">
        <Swiper
          slidesPerView={2}
          spaceBetween={40}
          initialSlide={1}
          centeredSlides={true}
          pagination={{
            clickable: true,
          }}
          modules={[Pagination]}
          className="mySwiper relative 2xl:w-full  flex mx-auto px-5  "
          breakpoints={{
            1536: {
              initialSlide: 1,
              slidesPerView: 3,
            },
            1280: {
              initialSlide: 1,
              slidesPerView: 2,
            },
            1024: {
              initialSlide: 1,
              slidesPerView: 2,
            },
            798: {
              slidesPerView: 1,
              initialSlide: 1,
            },
            460: {
              slidesPerView: 1,
              initialSlide: 1,
            },
            375: {
              slidesPerView: 1,
              initialSlide: 1,
            },
            320: {
              slidesPerView: 1,
              initialSlide: 1,
            },
          }}
        >
          {items?.map((item , i) => (
            <SwiperSlide key={i} className="swiper_slide  lg:max-w-[588px]   md:max-w-[500px]  max-w-[512px] 2xl:max-w-[588px]  mb-12 aspect-video rounded-3xl bg-[#F3F3F3]">
              <div className="absolute -left-5 top-2 z-10  ">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  xmlnsXlink="http://www.w3.org/1999/xlink"
                  width="92.424"
                  height="91.178"
                  viewBox="0 0 92.424 91.178"
                >
                  <defs>
                    <linearGradient
                      id="linear-gradient"
                      x1="1.745"
                      y1="1.215"
                      x2="0.073"
                      y2="-0.161"
                      gradientUnits="objectBoundingBox"
                    >
                      <stop offset="0" stopColor="#48759f" />
                      <stop offset="0.51" stopColor="#4a73a1" />
                      <stop offset="1" stopColor="#19314b" />
                    </linearGradient>
                  </defs>
                  <g
                    id="Group_70087"
                    data-name="Group 70087"
                    transform="translate(-304.282 -1263)"
                  >
                    <path
                      id="Subtraction_19"
                      data-name="Subtraction 19"
                      d="M-15457.506,10809.178a12.683,12.683,0,0,1-4.956-1.014c-4.32-1.845-7.47-5.656-9.731-8.77a73.011,73.011,0,0,1-10.8-21.839,26.931,26.931,0,0,0,5.588-2.755c11.231-7.319,14.27-22.08,12.3-33.462a32.791,32.791,0,0,0-6.266-14.851,32.506,32.506,0,0,1,8.159-4.009,28.723,28.723,0,0,1,8.936-1.481,22.936,22.936,0,0,1,6.665.957,19.97,19.97,0,0,1,6.1,3.057c5,3.7,8.5,10.017,9.845,17.784a36.454,36.454,0,0,1-1.307,17.649,26.083,26.083,0,0,1-10.241,13.759c-4.6,3-10.466,4.514-17.446,4.514-1.666,0-3.421-.088-5.216-.263,1.1,6.5,5.607,11.638,9.969,16.6l.033.039a83.959,83.959,0,0,1,5.769,7.071,3.713,3.713,0,0,1,.834,1.924,3.094,3.094,0,0,1-.947,2.093A9.5,9.5,0,0,1-15457.506,10809.178Z"
                      transform="translate(15827.838 -9455)"
                      fill="url(#linear-gradient)"
                    />
                    <path
                      id="Path_8345"
                      data-name="Path 8345"
                      d="M61.085,38.73c.045,1.656.161,3.3.343,4.931A73.346,73.346,0,0,0,74.872,78.394c2.6,3.579,5.664,7.032,9.728,8.773s9.324,1.333,12.25-1.983a3.164,3.164,0,0,0,.947-2.092,3.7,3.7,0,0,0-.834-1.923C91.455,73.3,82.79,66.928,81.2,57.454c7.8.763,16.1.028,22.662-4.251,9.9-6.45,13.56-19.765,11.545-31.4-1.185-6.843-4.262-13.656-9.845-17.788C95.419-3.49,80.51.405,71.956,8.486,63.71,16.276,60.788,27.671,61.085,38.73"
                      transform="translate(243.218 1263)"
                      fill="url(#linear-gradient)"
                    />
                  </g>
                </svg>
              </div>
              <div>
                <div className="flex justify-center mt-[41px]">
                  <img
                    src={item.img}
                    alt="img1"
                    className=" w-[76px] h-[76px] rounded-md"
                  />
                </div>
                <h2 className="text-center text-sm py-3 font-medium">
                  {item.title}
                </h2>
                <div className="flex justify-center">
                  <svg
                    id="star"
                    xmlns="http://www.w3.org/2000/svg"
                    width="16.16"
                    height="16.16"
                    viewBox="0 0 16.16 16.16"
                  >
                    <path
                      id="Vector"
                      d="M7.9.965l1.185,2.37a1.463,1.463,0,0,0,.956.707l2.148.357c1.374.229,1.7,1.225.707,2.209l-1.67,1.67a1.462,1.462,0,0,0-.35,1.219l.478,2.067c.377,1.636-.492,2.269-1.939,1.414L7.4,11.785a1.456,1.456,0,0,0-1.333,0L4.053,12.977c-1.441.855-2.316.215-1.939-1.414L2.592,9.5a1.462,1.462,0,0,0-.35-1.219L.572,6.607c-.983-.983-.667-1.98.707-2.209l2.148-.357a1.466,1.466,0,0,0,.949-.707L5.561.965C6.207-.322,7.258-.322,7.9.965Z"
                      transform="translate(1.347 1.399)"
                      fill="#e9c614"
                    />
                    <path
                      id="Vector-2"
                      data-name="Vector"
                      d="M0,0H16.16V16.16H0Z"
                      fill="#e9c614"
                      opacity="0"
                    />
                  </svg>
                  <svg
                    id="star"
                    xmlns="http://www.w3.org/2000/svg"
                    width="16.16"
                    height="16.16"
                    viewBox="0 0 16.16 16.16"
                  >
                    <path
                      id="Vector"
                      d="M7.9.965l1.185,2.37a1.463,1.463,0,0,0,.956.707l2.148.357c1.374.229,1.7,1.225.707,2.209l-1.67,1.67a1.462,1.462,0,0,0-.35,1.219l.478,2.067c.377,1.636-.492,2.269-1.939,1.414L7.4,11.785a1.456,1.456,0,0,0-1.333,0L4.053,12.977c-1.441.855-2.316.215-1.939-1.414L2.592,9.5a1.462,1.462,0,0,0-.35-1.219L.572,6.607c-.983-.983-.667-1.98.707-2.209l2.148-.357a1.466,1.466,0,0,0,.949-.707L5.561.965C6.207-.322,7.258-.322,7.9.965Z"
                      transform="translate(1.347 1.399)"
                      fill="#e9c614"
                    />
                    <path
                      id="Vector-2"
                      data-name="Vector"
                      d="M0,0H16.16V16.16H0Z"
                      fill="#e9c614"
                      opacity="0"
                    />
                  </svg>
                  <svg
                    id="star"
                    xmlns="http://www.w3.org/2000/svg"
                    width="16.16"
                    height="16.16"
                    viewBox="0 0 16.16 16.16"
                  >
                    <path
                      id="Vector"
                      d="M7.9.965l1.185,2.37a1.463,1.463,0,0,0,.956.707l2.148.357c1.374.229,1.7,1.225.707,2.209l-1.67,1.67a1.462,1.462,0,0,0-.35,1.219l.478,2.067c.377,1.636-.492,2.269-1.939,1.414L7.4,11.785a1.456,1.456,0,0,0-1.333,0L4.053,12.977c-1.441.855-2.316.215-1.939-1.414L2.592,9.5a1.462,1.462,0,0,0-.35-1.219L.572,6.607c-.983-.983-.667-1.98.707-2.209l2.148-.357a1.466,1.466,0,0,0,.949-.707L5.561.965C6.207-.322,7.258-.322,7.9.965Z"
                      transform="translate(1.347 1.399)"
                      fill="#e9c614"
                    />
                    <path
                      id="Vector-2"
                      data-name="Vector"
                      d="M0,0H16.16V16.16H0Z"
                      fill="#e9c614"
                      opacity="0"
                    />
                  </svg>
                  <svg
                    id="star"
                    xmlns="http://www.w3.org/2000/svg"
                    width="16.16"
                    height="16.16"
                    viewBox="0 0 16.16 16.16"
                  >
                    <path
                      id="Vector"
                      d="M7.9.965l1.185,2.37a1.463,1.463,0,0,0,.956.707l2.148.357c1.374.229,1.7,1.225.707,2.209l-1.67,1.67a1.462,1.462,0,0,0-.35,1.219l.478,2.067c.377,1.636-.492,2.269-1.939,1.414L7.4,11.785a1.456,1.456,0,0,0-1.333,0L4.053,12.977c-1.441.855-2.316.215-1.939-1.414L2.592,9.5a1.462,1.462,0,0,0-.35-1.219L.572,6.607c-.983-.983-.667-1.98.707-2.209l2.148-.357a1.466,1.466,0,0,0,.949-.707L5.561.965C6.207-.322,7.258-.322,7.9.965Z"
                      transform="translate(1.348 1.398)"
                      fill="#b8b8b8"
                    />
                    <path
                      id="Vector-2"
                      data-name="Vector"
                      d="M7.9.965c.625,1.253.355,3.626-.332,6.195-.614,2.311-1.758,4.78-2.484,5.208l-1.029.609c-1.441.855-2.316.215-1.939-1.414L2.592,9.5a1.462,1.462,0,0,0-.35-1.219L.572,6.607c-.983-.983-.667-1.98.707-2.209l2.148-.357a1.466,1.466,0,0,0,.949-.707L5.561.965C6.207-.322,7.258-.322,7.9.965Z"
                      transform="translate(1.347 1.399)"
                      fill="#e9c614"
                    />
                    <path
                      id="Vector-3"
                      data-name="Vector"
                      d="M0,0H16.16V16.16H0Z"
                      fill="#e9c614"
                      opacity="0"
                    />
                  </svg>
                  <svg
                    id="star"
                    xmlns="http://www.w3.org/2000/svg"
                    width="16.16"
                    height="16.16"
                    viewBox="0 0 16.16 16.16"
                  >
                    <path
                      id="Vector"
                      d="M7.9.965l1.185,2.37a1.463,1.463,0,0,0,.956.707l2.148.357c1.374.229,1.7,1.225.707,2.209l-1.67,1.67a1.462,1.462,0,0,0-.35,1.219l.478,2.067c.377,1.636-.492,2.269-1.939,1.414L7.4,11.785a1.456,1.456,0,0,0-1.333,0L4.053,12.977c-1.441.855-2.316.215-1.939-1.414L2.592,9.5a1.462,1.462,0,0,0-.35-1.219L.572,6.607c-.983-.983-.667-1.98.707-2.209l2.148-.357a1.466,1.466,0,0,0,.949-.707L5.561.965C6.207-.322,7.258-.322,7.9.965Z"
                      transform="translate(1.347 1.399)"
                      fill="#b8b8b8"
                    />
                    <path
                      id="Vector-2"
                      data-name="Vector"
                      d="M0,0H16.16V16.16H0Z"
                      fill="#b8b8b8"
                      opacity="0"
                    />
                  </svg>
                </div>
                <p className=" flex mx-5 text-center  mt-2">{item.desc}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
}
