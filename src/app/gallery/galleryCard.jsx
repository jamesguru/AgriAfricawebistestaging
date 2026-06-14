"use client";
import { RouteSelect, getGallery, removeTags } from "@/utils";
import Link from "next/link";
import { Fragment, useEffect, useState } from "react";
import { NewsPromotionSkeleton } from "@/utils";
import { usePathname } from "next/navigation";
import { Dialog, Transition } from "@headlessui/react";

const Blogcard = ({ width, slice, limit, action, page }) => {
  const pathName = usePathname();
  const [newsCard, setNewsCard] = useState([]);
  const [blogStatus, setBlogStatus] = useState(true);
  const [selectedCard, setSelectedCard] = useState(null); // New state for selected card
  const [open, setOpen] = useState(false);

  async function getNewsPr(limit = 4) {
    try {
      const data = await getGallery({
        limit,
        page: action?.pagination?.currentPage,
      });
      if (typeof action !== "undefined" && data.status) {
        action.pagination.actionMethod({
          ...data.pagination,
          current_page: 1,
          status: data.data.length > 0 ? true : false,
        });
      }
      setNewsCard([...data.data]);
      setBlogStatus(false);
    } catch (e) {
      if (typeof action !== "undefined") {
        action.pagination.actionMethod({
          current_page: 1,
          status: false,
        });
      }
    }
  }

  useEffect(() => {
    setBlogStatus(true);
    getNewsPr(limit);
  }, [limit, action?.pagination?.currentPage, selectedCard]);

  const closePopup = () => {
    setSelectedCard(null); // Close the popup by resetting selectedCard state
  };

  const getSelectedVideoIdFromUrl = (url) => {
    const youtubeRegex =
      /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?feature=player_embedded&v=))([^&\n?#]+)/;
    const match = url?.match(youtubeRegex);
    return match && match[1];
  };

  let selectedVideoId = "";

  if (selectedCard !== null) {
    selectedVideoId = getSelectedVideoIdFromUrl(selectedCard?.url);
  }
  console.log(selectedCard);

  return (
    <>
      {blogStatus ? (
        <NewsPromotionSkeleton />
      ) : (
        newsCard.map((blogData, i) => {
          const getVideoIdFromUrl = (url) => {
            const youtubeRegex =
              /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?feature=player_embedded&v=))([^&\n?#]+)/;
            const match = url.match(youtubeRegex);
            return match && match[1];
          };

          const videoId = getVideoIdFromUrl(blogData.url);

          console.log(selectedCard);

          return (
            <div
              key={blogData.id}
              className=" md:mt-0 mt-2  bg-black-03 cursor-pointer"
              onClick={() => {
                setSelectedCard(blogData);
                setOpen(true);
              }} // Set selected card data
            >
              <div>
                {blogData.galleryType === "IMAGE" ? (
                  <img
                    width={width}
                    src={
                      blogData.media === null
                        ? "/no-image-icon-6.png"
                        : blogData.url
                    }
                    alt={blogData.title}
                    className="w-full h-full sm:h-96 lg:h-48 object-cover"
                  />
                ) : (
                  <iframe
                    src={`https://www.youtube.com/embed/${videoId}`}
                    className="lg:object-cover object-contain aspect-video w-full h-48"
                    title={blogData.caption}
                    referrerPolicy="no-referrer"
                  />
                )}
              </div>
              <div className="text-sm p-5 flex flex-col gap-y-1.5 bg-black-03">
                <p className="text-base font-bold">
                  {removeTags(blogData.caption).slice(0, slice)}
                </p>
              </div>
            </div>
          );
        })
      )}

      {/* Popup Component */}
      {selectedCard !== null ? (
        <>
          <Transition.Root show={open} as={Fragment}>
            <Dialog as="div" className="relative z-[90]" onClose={setOpen}>
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0"
                enterTo="opacity-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100"
                leaveTo="opacity-0"
              >
                <div className="fixed inset-0 bg-font_black bg-opacity-75 transition-opacity" />
              </Transition.Child>

              <div className="fixed inset-0 z-[90] overflow-y-auto">
                <div className="flex min-h-full items-center justify-center p-4 bg-black bg-opacity-30 sm:p-0">
                  <Transition.Child
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                    enterTo="opacity-100 translate-y-0 sm:scale-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100 translate-y-0 sm:scale-100"
                    leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                  >
                    <Dialog.Panel className="relative rounded-md font-Nunito  transform overflow-hidden bg-white px-4 pt-5 pb-4 text-left shadow-xl transition-all sm:my-8 sm:p-6">
                      <div className="absolute top-0 right-0 pt-3 pr-5 block">
                        <button
                          type="button"
                          className="rounded-md bg-white hover:bg-grey_bg text-gray-400 hover:text-gray-500 focus:outline-none stroke-grey_border"
                          onClick={() => setOpen(!open)}
                        >
                          <span className="text-3xl" onClick={closePopup}>
                            &times;
                          </span>
                          {/* <XMarkIcon className="h-6 w-6" aria-hidden="true" /> */}
                        </button>
                      </div>
                      <div className="">
                        <div className="mt-3 sm:mt-0 sm:ml-4 text-left z-50">
                          <Dialog.Title
                            as="h3"
                            className="text-sm font-bold leading-6 text-font_black"
                          ></Dialog.Title>

                          <div className="">
                            <div className="p-4">
                              {selectedCard.galleryType === "IMAGE" ? (
                                <img
                                  src={
                                    selectedCard.media === null
                                      ? "/no-image-icon-6.png"
                                      : selectedCard.url
                                  }
                                  className="object-contain  md:max-w-lg mx-auto h-[500px]"
                                />
                              ) : (
                                <iframe
                                  src={`https://www.youtube.com/embed/${selectedVideoId}`}
                                  className="object-contain"
                                  height={500}
                                  width={700}
                                  referrerPolicy="no-referrer"
                                />
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </Dialog.Panel>
                  </Transition.Child>
                </div>
              </div>
            </Dialog>
          </Transition.Root>
        </>
      ) : null}
    </>
  );
};

export default Blogcard;
