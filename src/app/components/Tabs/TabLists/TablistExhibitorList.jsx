"use client";

import { useEffect, useState } from "react";
import {
  NewsPromotionSkeleton as ExhibitorListSkeleton,
  RouteSelect,
  fetchExhibitorList,
} from "../../../../utils";
import Pagination from "@/components/Pagination/Pagination";
import { GreenButton } from "@/components/Buttons/Buttons";

export default function TablistExhibitorList() {
  const [exhibitorsList, setExhibitorsList] = useState({
    status: false,
    data: [],
    pagination: {
      current_page: 0,
      last_page: 0,
    },
    message: "processing .. !",
  });
  const [isExhibitorListLoading, setExhibitorListLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  function setPage(pageNO) {
    setCurrentPage(pageNO);
  }
  async function getExhibitorsList() {
    setExhibitorListLoading(true);
    const response = await fetchExhibitorList({
      page: currentPage,
    });
    try {
      setExhibitorsList({
        ...response,
      });
    } catch (e) {
      setExhibitorsList({
        status: false,
        data: [],
        message: "something went wrong ",
        pagination: {
          current_page: 0,
          last_page: 0,
        },
      });
    }
    setExhibitorListLoading(false);
  }

  useEffect(() => {
    getExhibitorsList();
  }, [currentPage]);
  return (
    <div>
      <div className="md:grid md:grid-cols-3 gap-7 pb-10 md:overflow-hidden overflow-x-scroll mt-10">
        {exhibitorsList.status && !isExhibitorListLoading ? (
          exhibitorsList.data.map((p, i) => {
            const bgImage = `url('${p.document}')`;
            const slug = btoa(p.id)
            return (
              <div
                key={i}
                className="max-w-sm bg-white shadow-md pt-4 md:mt-0 mt-5"
                onClick={() => {
                  window.location.href = `${
                    RouteSelect.exhibitorList.page
                  }/${slug}`;
                }}
              >
                <h1 className="bg-moss-50 p-1 justify-center text-white flex text-base">Booth # {p?.Booth?.boothName}</h1>
                <div
                  className={`h-40 w-full`}
                  style={{
                    backgroundImage: bgImage,
                    backgroundPosition: "center",
                    backgroundSize: "contain",
                    backgroundRepeat: "no-repeat",
                  }}
                ></div>
                <div className="p-5 pb-2">
                  <h5 className="mb-2 text-lg font-bold tracking-tight text-jade-60 dark:text-white">{`${
                    p.title ?? ""
                  } ${p.Company.companyName ?? ""} ${p.lastName ?? ""}`}</h5>
                  {/* <p className=" font-normal text-jade-50 dark:text-gray-400">      
                   {p.description}
                  </p> */}
                </div>
                <div className="py-2 flex justify-between items-center mx-4">
                  <GreenButton className=" mt-0 text-center  p-2 my-2" pathName={""}>
                    VIEW DETAILS
                  </GreenButton>
                  <span className="inline-block  md:-translate-x-2 group-hover:opacity-100 hover:translate-x-0 duration-200">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="#006137"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      className="w-6 h-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                      />
                    </svg>
                  </span>
                </div>
              </div>
            );
          })
        ) : (
          <ExhibitorListSkeleton count={6} />
        )}
      </div>

      {exhibitorsList.status && !isExhibitorListLoading && (
        <Pagination
          setPage={setPage}
          currentPage={currentPage}
          paginationData={exhibitorsList.pagination}
        />
      )}
    </div>
  );
}
