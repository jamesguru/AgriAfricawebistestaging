"use client";
import React, { useEffect, useState } from "react";
import { downloadableTag, getIndividualExhibitor } from "@/utils";
import { usePathname } from "next/navigation";
import noImage from "../../../../public/download.png";
import { GreenButton } from "@/components/Buttons/Buttons";
import Link from "next/link";

const ExhibitorCard = () => {
  const router = usePathname();
  const pathParts = router.split("/");
  const lastPart = pathParts[pathParts.length - 1];
  const id = atob(lastPart);
  const [exhibitorData, setExhibitorData] = useState();
  const [isSeminarDataLoading, setIsSeminarDataLoading] = useState(true);

  async function getExhibitorData() {
    try {
      const response = await getIndividualExhibitor({ id: id });
      setExhibitorData(response?.data);
    } catch (e) { }
    setIsSeminarDataLoading(false);
  }
  console.log(exhibitorData);
  useEffect(() => {
    getExhibitorData();
  }, []);

  const downloadBlobPdf = () => {
    // Create a sample PDF Blob (Replace this with your actual Blob data)
    const pdfBlob = new Blob([`${exhibitorData?.Company?.companyDocument}`], {
      type: "application/pdf",
    });

    // Create a Blob URL
    const blobUrl = URL.createObjectURL(pdfBlob);

    // Open the Blob URL in a new tab
    window.open(blobUrl, "_blank");
  };

  async function onClickSubmitDownload() {
    try {
      const pdfURL = exhibitorData?.Company?.companyDocument;
      console.log(pdfURL, "pdfff");
      if (pdfURL) {
        const response = await fetch(pdfURL);
        const blob = await response.blob();

        const url = window.URL.createObjectURL(blob);

        // Open the PDF in a new tab
        window.open(url, "_blank");

        // Optionally, trigger the download of the PDF
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = "Brochure.pdf"; // Name for the downloaded file
        anchor.click();
      } else {
        console.log("No PDF available");
      }
    } catch (error) {
      console.error("Error downloading or opening PDF:", error);
    }
  }
  console.log(exhibitorData, "exhibitorData");
  return (
    <div className={`md:py-16 `}>
      <div
        className={`bg-white md:px-[72px] px-5 md:py-16 py-12 relative z-50 md:-mt-44 -mt-32}`}
      >
        <div className="flex lg:flex-nowrap flex-wrap w-full items-center gap-5">
          {exhibitorData?.document !== "" ? (
            <img
              src={exhibitorData?.document}
              className="aspect-square w-60 h-60 object-contain"
            />
          ) : (
            <p className="w-1/4 "> No Image </p>
          )}
          <div className="flex flex-col w-full border-black/[4%] border-2 pb-4">
            <div className="flex flex-col lg:flex-row items-center">
              <div className="py-3 px-6 bg-jade-50 lg:w-32 w-full flex justify-center flex-wrap gap-2 lg:gap-0 text-center right-0 top-0 text-white">
                <p className="text-size-15">Booth#</p>
                <span className="uppercase block lg:text-size-22 font-extrabold">
                  {exhibitorData?.Booth?.boothName || "N/A"}
                </span>
              </div>
              <div className="py-4 w-full bg-black/[3%] px-6 lg:px-6  flex-col md:flex-row  gap-1 flex">
                <h1 className="text-1xl text-jade-60 font-bold">
                  Company Name :{" "}
                  <span className="text-black">
                    {exhibitorData?.Company.companyName
                      ? exhibitorData?.Company.companyName
                      : "N/A"}
                  </span>
                </h1>
                <span className="hidden md:flex">|</span>
                <h1 className="text-1xl text-jade-60 font-bold ">
                  Country :{" "}
                  <span className="text-black">
                    {exhibitorData?.Country.name
                      ? exhibitorData?.Country.name
                      : "N/A"}
                  </span>
                </h1>
                <span className="hidden md:flex">|</span>
                <h1 className="text-1xl text-jade-60 font-bold ">
                  Line of business :{" "}
                  <span className="text-black">
                    {exhibitorData?.business ? exhibitorData?.business : "N/A"}
                  </span>
                </h1>
              </div>
            </div>
            <div className="px-6 flex-col flex py-2">
              <h2 className="text-xl font-bold border-b-2 pb-2  border-b-black/[10%] ">
                About Us{" "}
              </h2>
              <h3 className="mt-2 text-green-600">
                {exhibitorData?.description
                  ? exhibitorData?.description
                  : "N/A"}
              </h3>
              <h2 className="text-xl font-bold border-b-2 pb-2 mt-2  border-b-black/[10%] ">
                Contact Information{" "}
              </h2>
              <div className="flex items-center gap-2">
                <span className="text-green-600 font-bold">
                  Contact Person :{" "}
                </span>
                <h3 className="">
                  {exhibitorData?.firstName ? exhibitorData?.firstName : "N/A"}
                </h3>
              </div>
              <div className="flex items-center gap-x-2">
                <span className="text-green-600 font-bold">Tel No. : </span>
                <h3 className="">
                  {exhibitorData?.displayPhone
                    ? exhibitorData?.displayPhone
                    : "N/A"}
                </h3>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-green-600 font-bold">Email : </span>
                <h3 className="">
                  {exhibitorData?.email ? exhibitorData?.email : "N/A"}
                </h3>
              </div>
              <div className="w-full flex justify-end items-center gap-2">
                <button
                  className={`bg-moss-50 hover:bg-moss-60 border border-moss-50 hover:border-moss-60 font-medium leading-[18px] tracking-[1.2px] text-xs uppercase text-white mt-0 text-center w-[200px]   p-[8px] rounded-sm`}
                  onClick={() => {
                    const pdfUrl = `${exhibitorData?.Company?.companyDocument}`;

                    // Create an anchor element
                    const link = document.createElement("a");
                    link.href = pdfUrl;
                    link.target = "_blank";
                    link.download = true;
                    link.setAttribute("rel", "noopener noreferrer");
                    link.click();
                  }}
                >
                  Download Brochure
                </button>

                {/* <GreenButton
                  className=" mt-0 text-center w-[200px]   p-2 "
                  pathName={"/B2B"}
                >
                  Book B2b Meeting
                </GreenButton> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExhibitorCard;
