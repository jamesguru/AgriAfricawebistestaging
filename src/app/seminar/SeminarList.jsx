"use client";

import { GreenButton } from "@/components/Buttons/Buttons";
import {
  RouteSelect,
  SeminarViewSkeleton,
  fetchSeminarList,
  getIndividualSeminar,
} from "@/utils";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function SeminarTabList() {
  const pathName = usePathname();
  const [expandedItems, setExpandedItems] = useState([]);

  const [seminarList, setSeminarList] = useState({
    status: false,
    data: [],
    message: "processing..!",
  });
  const [isLoadingSeminarList, setIsSeminarList] = useState(true);

  async function getSEminarList() {
    try {
      const reponse = await fetchSeminarList();
      setSeminarList({
        ...reponse,
      });
    } catch (e) {
      setSeminarList({
        status: false,
        message: "something went wrong",
        data: [],
      });
    }
    setIsSeminarList(false);
  }

  const handleOpen = (index) => {
    const updatedExpandedItems = [...expandedItems];
    updatedExpandedItems[index] = !updatedExpandedItems[index];
    setExpandedItems(updatedExpandedItems);
  };
  useEffect(() => {
    getSEminarList();
  }, []);
  // console.log(seminarList);
  return (
    <>
      {isLoadingSeminarList ? (
        <SeminarViewSkeleton />
      ) : (
        <div className={`${pathName === "/visit" ? "" : "md:py-10 lg:py-12 "} `}>
          <div
            className={`bg-white   ${pathName === "/visit"
              ? ""
              : "md:px-[72px] px-5 md:py-10 pb-16 lg:py-12 relative z-10 md:-mt-44 "
              }`}
          >
            {seminarList.status &&
              seminarList.data.map((list, i) => (
                <div
                  key={i}
                  className={` ${pathName === "/visit"
                    ? "md:flex  mt-5 px-3"
                    : "md:flex  py-7 px-7 lg:mt-20 max-w-screen-lg mx-auto"
                    }  items-center drop-shadow-lg bg-white hover:bg-gray-100 rounded-xl`}
                >
                  <img
                    className={`object-cover ${
                      pathName === "/visit"
                        ? "w-[200px] p-2 rounded-xl"
                        : "w-[300px]"
                    } `}
                    src={list.document}
                    alt=""
                  />
                  <div className="flex flex-col p-4 leading-normal justify-start items-start w-full">
                    <div className="">
                      <h5
                        className={
                          "text-xl font-bold tracking-tight text-green-700 dark:text-white"
                        }
                      >
                        Topic : {list.topic}
                      </h5>
                      <span
                        className="p-0.5 text-primary-blue font-bold"
                        type="button"
                      >
                        Time:{list.time.toUpperCase()}
                      </span>
                    </div>
                    <div className="mt-4 space-y-1 mb-2">
                      <h2
                        className={`text-2xl border-b-[2px] mb-5 border-blue-gray-100 font-semibold w-full ${pathName === "/visit" ? "hidden " : "block "
                          }  `}
                      >
                        BRIEF SUMMARY
                      </h2>
                      <p
                        className={` font-normal text-gray-700 dark:text-gray-400 ${
                          pathName === "/visit"
                            ? "line-clamp-2 "
                            : "line-clamp-none "
                        }   `}
                      >
                        <p
                          className={`font-normal text-gray-700 dark:text-gray-400`}
                        >
                          {/* {list?.description.slice(0, 200)} */}
                          {expandedItems&&expandedItems[i]
                            ? list?.description
                            : list?.description.slice(0, 200)}
                        </p>
                        {list?.description?.length >= 200 ?
                          <button
                            onClick={() => handleOpen(i)}
                            className="text-green-700 hover:text-green-900"
                          >
                            {expandedItems[i] ? "Read less" : "Read more"}
                            {/* {"Read more"} */}
                          </button> : ""}
                      </p>
                    </div>{" "}
                    <GreenButton
                      className="py-2.5 px-3.5 w-fit"
                      onClick={() => {
                        window.location.href = `${RouteSelect.seminar.page}/${list.seminarCode}`;
                      }}
                      type="button"
                    >
                     View Deatils
                    </GreenButton>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </>
  );
}
