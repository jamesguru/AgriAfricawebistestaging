"use client";

import {
  overviewUserImg,
  layer01,
  layer02,
  layer03,
  layer04,
  layer05,
  layer06,
  layer07,
  layer08,
  layer09,
  layer10,
} from "@/assets/images";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { GiHoneypot } from "react-icons/gi";
import { useState } from "react";
import { GreenButton } from "@/components/Buttons/Buttons";
import { useRef } from "react";
import { useCallback } from "react";

const VideoBox = ({ poster }) => {
  return (
    <div>
      <div className="relative">
        <video poster={poster} className="w-full h-[192px] object-cover">
          <source src="/big-buck-bunny_trailer.webm" type="video/webm" />
        </video>
        <button className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <img src="/play-btn.svg" width={65} height={65} alt="play button" />
        </button>
      </div>
      <span className="py-3.5 bg-black-03 block text-center text-sm md:text-base">
        Some Video Caption Here
      </span>
    </div>
  );
};

// const ExhibitOverviewTabCards = () => {
//   const exhibitCards = [
//     { id: 1, title: "Honey", img: layer01 },
//     { id: 2, title: "Mushroom", img: layer02 },
//     { id: 3, title: "Cocopeat & Seed Propagation", img: layer03 },
//     { id: 4, title: "Poultry & Poultry Products", img: layer04 },
//     { id: 5, title: "Dairy & Dairy products", img: layer05 },
//     { id: 6, title: "Livestock & Meat", img: layer06 },
//     { id: 7, title: "Animal Health", img: layer07 },
//     { id: 8, title: "Plant Health", img: layer08 },
//     { id: 9, title: "Human Health", img: layer09 },
//     { id: 10, title: "Herbs & Spices", img: layer10 },
//     { id: 11, title: "Fruits", img: layer01 },
//     { id: 12, title: "Grains & Flour", img: layer01 },
//     { id: 13, title: "Vegetables", img: layer01 },
//     { id: 14, title: "Logistics", img: layer01 },
//     { id: 15, title: "Irrigation & Related", img: layer01 },
//     { id: 16, title: "Flowers", img: layer01 },
//     { id: 17, title: "Fish", img: layer01 },
//     { id: 18, title: "Coffee", img: layer01 },
//     { id: 19, title: "Tea", img: layer01 },
//     { id: 20, title: "Agri insurance", img: layer02 },
//     { id: 21, title: "Oil Seeds", img: layer02 },
//     { id: 22, title: "Nuts", img: layer02 },
//     { id: 23, title: "Trees & Tree Products", img: layer02 },
//     { id: 24, title: "Investments in Agricultural", img: layer02 },
//     { id: 25, title: "Financial Institutions", img: layer02 },
//     { id: 26, title: "Agricultural Tourism", img: layer02 },
//     { id: 27, title: "Developmental Partners", img: layer02 },
//     { id: 28, title: "Asset managers", img: layer02 },
//     { id: 29, title: "Farm managers", img: layer02 },
//     { id: 30, title: "Agronomists", img: layer02 },
//   ];
//   const [visibleCardCount, setVisibleCardCount] = useState(10);

//   const showMoreCards = () => {
//     setVisibleCardCount(visibleCardCount + 10);
//   };
//   const visibleCards = exhibitCards.slice(0, visibleCardCount);
//   const tabCards = visibleCards.map((cardItem, index) => (
//     <>
//       <div
//         key={cardItem.id}
//         className="p-3 bg-black-03 flex gap-y-0.5 flex-col justify-center items-center text-center"
//       >
//         <img src={cardItem.img} alt={cardItem.title} />
//         <p className="font-semibold">{cardItem.title}</p>
//       </div>
//     </>
//   ));
//   return (
//     <div className="w-full">
//         <div className="grid gap-x-4 gap-y-5 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 mt-5 text-black">
//       {tabCards}
//       </div>
//       <div className="w-full">
//         {visibleCardCount < exhibitCards.length && <a onClick={showMoreCards} className="flex justify-end mt-2 text-green-800 cursor-pointer underline text-base font-semibold">View More</a>}
//         {visibleCardCount === exhibitCards.length && (
//           <a onClick={() => setVisibleCardCount(10)} className="flex justify-end mt-2 text-green-800 cursor-pointer underline text-base font-semibold">View Less</a>
//         )}
//       </div>
//     </div>
//   );
// };

const ExhibitOverviewTabCards = () => {
  const exhibitCards = [
    { id: 1, title: "Honey", img: layer01 },
    { id: 2, title: "Mushroom", img: layer02 },
    { id: 3, title: "Cocopeat & Seed Propagation", img: layer03 },
    { id: 4, title: "Poultry & Poultry Products", img: layer04 },
    { id: 5, title: "Dairy & Dairy products", img: layer05 },
    { id: 6, title: "Livestock & Meat", img: layer06 },
    { id: 7, title: "Animal Health", img: layer07 },
    { id: 8, title: "Plant Health", img: layer08 },
    { id: 9, title: "Human Health", img: layer09 },
    { id: 10, title: "Herbs & Spices", img: layer10 },
    { id: 11, title: "Fruits", img: layer01 },
    { id: 12, title: "Grains & Flour", img: layer01 },
    { id: 13, title: "Vegetables", img: layer01 },
    { id: 14, title: "Logistics", img: layer01 },
    { id: 15, title: "Irrigation & Related", img: layer01 },
    { id: 16, title: "Flowers", img: layer01 },
    { id: 17, title: "Fish", img: layer01 },
    { id: 18, title: "Coffee", img: layer01 },
    { id: 19, title: "Tea", img: layer01 },
    { id: 20, title: "Agri insurance", img: layer02 },
    { id: 21, title: "Oil Seeds", img: layer02 },
    { id: 22, title: "Nuts", img: layer02 },
    { id: 23, title: "Trees & Tree Products", img: layer02 },
    { id: 24, title: "Investments in Agricultural", img: layer02 },
    { id: 25, title: "Financial Institutions", img: layer02 },
    { id: 26, title: "Agricultural Tourism", img: layer02 },
    { id: 27, title: "Developmental Partners", img: layer02 },
    { id: 28, title: "Asset managers", img: layer02 },
    { id: 29, title: "Farm managers", img: layer02 },
    { id: 31, title: "Agriculturaltechnology and machinery", img: layer02 },
    { id: 32, title: "Agriculturalinputs", img: layer02 },
    { id: 33, title: "Value addition", img: layer02 },
    { id: 34, title: "Poultry technology and poultry products", img: layer02 },
    { id: 35, title: "Dairy technology and dairy products", img: layer02 },
    { id: 36, title: "Livestock pharmaceuticals", img: layer02 },
    { id: 37, title: "Pest control products for both livestock and crops", img: layer02 },
    { id: 38, title: "Mushroom and mushroom technology", img: layer02 },
    { id: 39, title: "Extension Services", img: layer02 },
    { id: 40, title: "Seed propagation", img: layer02 },
  ];

  const [visibleCardCount, setVisibleCardCount] = useState(10);
  const [isFetching, setIsFetching] = useState(false);

  const observer = useRef();

  const lastCardRef = useCallback(
    (node) => {
      if (isFetching || !node) return;

      const options = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1,
      };

      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          setIsFetching(true);
          setTimeout(() => {
            setVisibleCardCount((prevCount) =>
              Math.min(prevCount + 10, exhibitCards.length)
            );
            setIsFetching(false);
          }, 1000); // Simulated delay, you can remove this in Your actual implementation
        }
      }, options);

      observer.current.observe(node);
    },
    [isFetching, exhibitCards]
  );

  const visibleCards = exhibitCards.slice(0, visibleCardCount);

  const tabCards = visibleCards.map((cardItem, index) => (
    <div
      key={cardItem.id}
      ref={index === visibleCards.length - 1 ? lastCardRef : null}
      className="p-3 hover:bg-green-100/50 hover:border-green-500 hover:border-2 bg-black-03 flex gap-y-0.5 flex-col justify-center items-center text-center"
    >
      {/* <img src={cardItem.img} alt={cardItem.title} /> */}
      <p className="font-semibold text-green-800">{cardItem.title}</p>
    </div>
  ));

  return (
    <div className="w-full h-[330px] overflow-y-auto">
      <div className="grid gap-x-4 gap-y-5 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 mt-5 text-black">
        {tabCards}
      </div>
    </div>
  );
};

export default ExhibitOverviewTabCards;


export { VideoBox, ExhibitOverviewTabCards };
