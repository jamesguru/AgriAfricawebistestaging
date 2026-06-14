"use client";

import React, { useEffect, useState, useRef } from "react";
import { GreenButton } from "../Buttons/Buttons";
import {
  RouteSelect,
  StretegicPartnerSkeleton,
  getStrategicParters,
  getUploadUri,
  removeTags,
} from "../../utils";
import { usePathname, useRouter } from "next/navigation";
import PopupModal from "./PopupModal.css";
import { HorizontalScroll } from "./HorizontalScroll.jsx"
const LastPage = () => {
  const routname = usePathname();
  const router = useRouter()
  if (routname === "/about-us") {
    return (
      <section className="bg-about-partner bg-no-repeat bg-cover">
        <div className="md:mb-[72px] container">
          <div>
            <div className="items-center md:px-12 px-5 lg:py-[135px] md:py-[90px] py-11 text-white">
              <p className="md:text-[31px] text-[22px] font-extrabold md:leading-10 leading-7 pb-[30px]">
                Agri Africa: Cultivating Prosperity, Uniting Visions, and
                Empowering Agricultural
              </p>
              <p className="pb-[30px] md:text-[21px] text-base md:leading-7 leading-5">
                Join the movement towards a bountiful future. Be part of Agri
                Africa journey to create sustainable wealth and elevate
                agriculture to new heights. Whether you are seeking valuable
                partnerships, innovative B2B connections, or market access, our
                dynamic platform awaits. Let cultivate success together. Get
                involved now and sow the seeds of transformation.
              </p>
              <div className="text-start">
                <GreenButton pathName="#" className="px-5 py-3" onClick={() => router.push("/contact-us")}>
                  Become a Partner
                </GreenButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  } else {
    return (
      <section>
        <div className="md:container md:mb-[72px]">
          <div
            className="bg-backgroundpartner bg-no-repeat bg-cover bg-center"
            style={{
              backgroundPosition: "0% 30%",
            }}
          >
            <div className="grid grid-cols-4 lg:gap-4 items-center md:px-12 px-5 py-12 text-jade-50 font-semibold">
              <p className="lg:col-span-3 col-span-4 md:text-[21px] md:leading-7 leading-6">
                Become our partner or sponsor for AgriExpo 2023 and position
                Your brand at the forefront of the thriving agriculture
                industry, fostering meaningful connections and driving
                innovation for a greener future.
              </p>
              <div className="lg:text-end text-start lg:col-span-1 col-span-4 lg:mt-0 mt-8">
                <GreenButton pathName="#" className="px-5 py-3">
                  Become a Partner
                </GreenButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
};
export default function Strategicpartners({ skeletoncount, slice }) {
  const pathName = usePathname();
  const isStrategicPartner = pathName === "/strategic-partners";
  const [stretegicPartner, setStrategicPartner] = useState({
    status: false,
    message: "",
    data: [],
  });
  // gitlab test
  const [popupVisible, setPopupVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  async function fetchStrategicPartners() {
    try {
      const rawData = await getStrategicParters();
      let strategicParternsData = rawData.data.map((sp) => {
        return {
          src: sp.media.url,
          alt: sp.name,
          website: sp.website,
          description: sp.description,
        };
      });
      setStrategicPartner({
        ...rawData,
        data: strategicParternsData,
      });
    } catch (e) { }
  }
  function handleOnClick(p, i) {
    setSelectedImage(p);

    setPopupVisible(true);
  }
  useEffect(() => {
    fetchStrategicPartners();
  }, []);

  return (
    <>
      <section id="partners" className="scroll-mt-11">
        <div className="container">
          <div className="m mt-10 sm:mb-8 mb-11">
            {!isStrategicPartner ? (
              <div className="flex justify-between md:mb-12 mb-5">
                <h2 className="text-jade-90 font-bold md:text-size-32 text-size-22 md:leading-[44px] leading-[30px]">
                  Our Strategic Partners
                </h2>
                <GreenButton
                  onClick={() => {
                    window.location.href = RouteSelect.strategicPartners.page;
                  }}
                  type="button"
                  className="px-[14px] py-2 md:inline-flex items-center gap-2"
                >
                  <span className="md:inline-flex hidden">View All</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="21"
                    viewBox="0 0 20 21"
                    fill="none"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M7.62627 4.79289C8.01679 4.40237 8.64996 4.40237 9.04048 4.79289L14.0405 9.79289C14.431 10.1834 14.431 10.8166 14.0405 11.2071L9.04048 16.2071C8.64996 16.5976 8.01679 16.5976 7.62627 16.2071C7.23574 15.8166 7.23574 15.1834 7.62627 14.7929L11.9192 10.5L7.62627 6.20711C7.23574 5.81658 7.23574 5.18342 7.62627 4.79289Z"
                      fill="white"
                    />
                  </svg>
                </GreenButton>
              </div>
            ) : (
              <></>
            )}
            {/* {stretegicPartner.status ? (
              <div className="grid md:grid-cols-5 grid-cols-2 gap-7 md:overflow-hidden overflow-x-scroll">
                {stretegicPartner.data.map((p, i) => {
                  return (
                    <div
                      key={i}
                      className="h-[108px] bg-[rgba(0,0,0,0.02)] w-full px-6"
                    >
                      <a href={p.website} target="_blank">
                        <img
                          src={p.src}
                          className="img-fluid h-full object-contain mx-auto aspect-video"
                          alt={p.alt}
                          height={108}
                        />
                      </a>
                    </div>
                  );
                })}
              </div>
            )  */}
            {stretegicPartner.status ? (
              <div
                className="flex gap-7 overflow-x-auto md:overflow-x-auto scroll-smooth px-1 scrollbar-hide-custom"
                style={{
                  scrollBehavior: 'smooth',
                  willChange: 'scroll-position',
                }}
              >
                <HorizontalScroll onClick={handleOnClick} partners={stretegicPartner.data} />
                {/* {
                  typeof slice !== "undefined" && slice === "none" ?
                    stretegicPartner.data.map((p, i) => {
                      return (
                        <div
                          key={i}
                          className="h-[108px] bg-[rgba(0,0,0,0.02)] min-w-[180px] w-[180px] flex-shrink-0 px-6 flex items-center justify-center"
                          style={{ aspectRatio: '16 / 9' }}
                        >
                          <img
                            src={p.src}
                            onClick={() => {
                              handleOnClick(p);
                            }}
                            className="img-fluid h-full object-contain mx-auto aspect-video cursor-pointer"
                            alt={p.alt}
                            height={108}
                          />
                        </div>
                      )
                    })
                    :
                    <>
                      <HorizontalScroll onClick={handleOnClick} partners={stretegicPartner.data} />
                    </>

                } */}
              </div>
            ) : (
              <StretegicPartnerSkeleton count={skeletoncount ?? 5} />
            )}
            {/* pathName === "/about-us" && */}
            {popupVisible && selectedImage && (
              <div className="popupModal">
                <div className="popup-content data-contents">
                  <span
                    className="close-popup"
                    onClick={() => setPopupVisible(false)}
                  >
                    &times;
                  </span>
                  <div className="flex  ">
                    <div className="sm:w-1/5 sm:m-4 sm:py-0 py-4 ">
                      <img src={selectedImage.src} alt={selectedImage.alt} />
                    </div>

                    <div
                      className=" sm:w-4/5 p-3 h-full max-h-[600px] overflow-auto"
                      dangerouslySetInnerHTML={{
                        __html: selectedImage.description,
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}