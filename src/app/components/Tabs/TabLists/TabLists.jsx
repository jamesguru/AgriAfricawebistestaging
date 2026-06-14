import B2BmettingForm from "@/app/B2B/B2BmettingForm";
import Blogcard from "@/app/components/Blogcard/Blogcard";
import { ChevronDown, overviewUserImg, visOverImg01 } from "@/assets/images";
import { GreenButton } from "@/components/Buttons/Buttons";
import {
  Free_Ticket_Exhibitor,
  Free_Ticket_Visitor,
} from "@/components/Free_E_Ticket/Free_E_Ticket_Vis";
import {
  RouteSelect,
  StretegicPartnerSkeleton,
  downloadableTag,
  getFloorplanImg,
  getFloorplanPdf,
  getStrategicParters,
} from "@/utils";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ExhibitForm from "../../form/ExhibitForm";
import { ExhibitOverviewTabCards, VideoBox } from "./TablistComponents";
import TablistOverview from "./TablistOverview";
import TablistExhibitorList from "./TablistExhibitorList";
import TablistSeminar from "./TablistSeminar";
import SeminarTabList from "@/app/seminar/SeminarList";
// import Testimonials from "@/components/Carousel/ReviewCarousel";
import { Carousel } from "@material-tailwind/react";
import { GrFormPrevious, GrFormNext } from "react-icons/gr";
import { getPageContent } from "@/utils";
import TablistOverviewExhibit from "./TablistOverviewExhibit";
const Overview = () => {
  return (
    <>
      <div>
        <article className="bg-white px-5 py-10 md:p-10 lg:p-p-60">
          <h2 className="text-jade-50 text-size-21 md:text-2xl font-extrabold">
            Are you in agribusiness? Raise Your expectations!
          </h2>
          <div className="flex flex-col items-center xl:flex-row gap-5 xl:gap-11 my-7 xl:items-start">
            <p className="text-sm md:text-base">
              2025 Africa Agricultural Expo is Your start in a journey to unlock
              new opportunities, business relationships and in-depth knowledge
              of agricultural practices. Participating exhibitors innovate
              across key agricultural value chains, from production to
              sustainable financial intervention. The very best players and
              practitioners of agriculture will demonstrate proven solutions
              that is raising the standard of African agriculture.
            </p>
            {/* <p className="text-sm md:text-base">
              2025 Agri Africa Expo and Conference is Your start in a journey to
              unlock new opportunities, business relationships and in-depth
              knowledge of agricultural practices. Participating exhibitors
              innovate across key agricultural value chains, from production to
              sustainable financial intervention. The very best players and
              practitioners of agriculture will demonstrate proven solutions
              that is raising the standard of African agriculture.
            </p> */}
            <img
              src={visOverImg01}
              alt=""
              className="aspect-square sm:aspect-auto object-cover"
            />
          </div>
          <div>
            <TablistOverview />
          </div>
        </article>
      </div>
    </>
  );
};

const WhyAttendTab = () => {
  return (
    <>
      <div>
        <article className="bg-white px-5 py-10 md:p-10 lg:p-p-60">
          <h2 className="text-jade-50 text-size-21 md:text-2xl font-extrabold">
            Why the 2025 Africa International Agricultural Expo?
          </h2>
          <div className="text-sm md:text-base mt-4">
            <p>
              At Agri-Africa, we see the 4-day expo and conference as a catalyst
              for lasting business and growth. For both visitors and exhibitors,
              we ensure that meaningful connections are created, nurtured, and
              taken to a value creating conclusion. We do this
            </p>
            <ul className="mt-3 list-disc list-inside">
              <li>Seminars</li>
              <li>B2B Forums.</li>
              <li>Post event community engagement.</li>
              <li>Vetted and proven exhibitors.</li>
            </ul>
          </div>
          <div className="mt-8">
            <h3 className="text-jade-50 text-size-21 md:text-2xl font-extrabold">
              Stay Ahead With Agri-Africa Exhibition
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 my-4">
              <Blogcard width={292} limit={3} slice={170} />
            </div>
            <GreenButton
              type="button"
              onClick={() => {
                window.location.href = RouteSelect.newsPr.page;
              }}
              className="flex gap-2 py-3 px-5 ml-auto mt-4 align-center"
            >
              View All
              <img src={ChevronDown} alt="link" className="-rotate-90" />
            </GreenButton>
          </div>
        </article>
        <div className="mt-8">
          <Free_Ticket_Visitor />
        </div>
      </div>
    </>
  );
};
const PartnersTab = () => {
  const pathName = usePathname();
  const isStrategicPartner = pathName === "/strategic-partners";
  const [stretegicPartner, setStrategicPartner] = useState({
    status: false,
    message: "",
    data: [],
  });
  async function fetchStrategicPartners() {
    try {
      const rawData = await getStrategicParters();
      let strategicParternsData = rawData.data.map((sp) => {
        return {
          src: sp.media.url,
          alt: sp.name,
          website: sp.website,
        };
      });
      strategicParternsData = strategicParternsData;
      // if (typeof slice !== "undefined" && slice === "none") {
      // } else {
      //   strategicParternsData = strategicParternsData.slice(0, 5); // Only Top 6
      // }
      setStrategicPartner({
        ...rawData,
        data: strategicParternsData,
      });
    } catch (e) {}
  }

  useEffect(() => {
    fetchStrategicPartners();
  }, []);

  return (
    <>
      <article className="bg-white py-6 ">
        <section id="partners" className="scroll-mt-11">
          <div className="container">
            {stretegicPartner.data.length > 0 && (
              <div className="md:mt-20 mt-10 sm:mb-8 mb-11">
                {!isStrategicPartner ? (
                  <div className="flex justify-between md:mb-12 mb-5">
                    <h2 className="text-jade-90 font-bold md:text-size-32 text-size-22 md:leading-[44px] leading-[30px]">
                      Our Strategic Partners
                    </h2>
                    <GreenButton
                      onClick={() => {
                        window.location.href =
                          RouteSelect.strategicPartners.page;
                      }}
                      type="button"
                      className="px-[14px] py-2 md:inline-flex items-center gap-2 hidden"
                    >
                      View All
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
                {stretegicPartner.status ? (
                  <div className="md:grid md:grid-cols-5 gap-7 md:overflow-hidden overflow-x-scroll">
                    {stretegicPartner.data.map((p, i) => {
                      return (
                        <div
                          key={i}
                          className="h-[108px] bg-[rgba(0,0,0,0.02)] p-5 w-full md:mt-0 mt-6"
                        >
                          <img
                            src={p.src}
                            className="img-fluid h-full object-contain mx-auto aspect-video "
                            alt={p.alt}
                            height={108}
                          />
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <StretegicPartnerSkeleton count={5} />
                )}
              </div>
            )}
          </div>
        </section>
        <div className="mt-20 p-5">
          <Free_Ticket_Visitor />
        </div>
      </article>
    </>
  );
};
const PerformanceTab = () => {
  const [tastimonialCarousal, setTastimonialCarousal] = useState([]);

  async function getStackholders() {
    const response = await getPageContent("TESTIMONIAL");
    console.log(response);
    if (response.status) {
      setTastimonialCarousal(response.data);
    }
  }
  useEffect(() => {
    getStackholders();
  }, []);

  const theme = {
    carousel: {
      defaultProps: {
        prevArrow: ({ loop, handlePrev, firstIndex }) => {
          return (
            <button
              onClick={handlePrev}
              disabled={!loop && firstIndex}
              className="!absolute top-2/4 left-4 -translate-y-2/4 rounded-full select-none transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none w-12 max-w-[48px] h-12 max-h-[48px] text-green-900 hover:bg-black/10 active:bg-white/30 grid place-items-center"
            >
              <GrFormPrevious
                strokeWidth={3}
                className="-ml-1 h-7 w-7 text-green-800"
              />
            </button>
          );
        },
        nextArrow: ({ loop, handleNext, lastIndex }) => (
          <button
            onClick={handleNext}
            disabled={!loop && lastIndex}
            className="!absolute top-2/4 right-4 -translate-y-2/4 rounded-full select-none transition-all disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none w-12 max-w-[48px] h-12 max-h-[48px] text-white hover:bg-black/10 active:bg-white/30 grid place-items-center"
          >
            <GrFormNext strokeWidth={3} className="ml-1 h-7 w-7" />
          </button>
        ),
        navigation: ({ setActiveIndex, activeIndex, length }) => (
          <div className="absolute bottom-4 left-2/4 z-50  -translate-x-2/4 gap-2 hidden">
            {new Array(length).fill("").map((_, i) => (
              <span
                key={i}
                className={`block h-3 w-3 cursor-pointer rounded-full transition-colors content-[''] ${
                  activeIndex === i ? "" : ""
                }`}
                onClick={() => setActiveIndex(i)}
              />
            ))}
          </div>
        ),
      },
    },
  };

  return (
    <>
      <div>
        <article className="bg-white px-5 py-10 ">
          <h2 className="text-jade-50 text-size-21 md:text-2xl font-extrabold">
            2023 Performance
          </h2>
          <div className="mt-4">
            <p className="text-sm md:text-base">
              At Agri-Africa, we see the 4-day expo and conference as a catalyst
              for lasting business and growth. For both visitors and exhibitors,
              we ensure that meaningful connections are created, nurtured, and
              taken to a value creating conclusion. We do this through:
            </p>
            <div className="grid grid-cols-[repeat(auto-fit,_minmax(150px,_1fr))] gap-4 text-center [&>*]:bg-[#E8E8E8] mt-4 text-jade-50">
              <div className="py-4 px-4">
                <span className="text-2xl block">9</span>
                <p className="font-bold mt-1">Countries</p>
              </div>
              <div className="py-4 px-4">
                <span className="text-2xl block">153</span>
                <p className="font-bold mt-1">DOCUMENTED EXHIBITORS</p>
              </div>
              <div className="py-4 px-4">
                <span className="text-2xl block">5,000+</span>
                <p className="font-bold mt-1">Visitors</p>
              </div>
              <div className="py-4 px-4">
                <span className="text-2xl block">300K</span>
                <p className="font-bold mt-1">USD Media Value</p>
                {/* <span className="text-2xl block">300K</span>
                <p className="font-bold mt-1">USD Media Value</p> */}
              </div>
            </div>
            <div className="mt-4">
              <div className="bg-[url('/exbhibit-overview-related-bg.png')] bg-no-repeat bg-cover py-9 px-3.5 ms:px-6 md:px-11 text-white mt-4 md:mt-7">
                <h3 className="text-lg font-extrabold leading-10">
                  Download the Overview Report
                </h3>
                <ExhibitForm />
              </div>
              {/* <WhiteBlackbtn
                type="button"
                onClick={() => {
                  downloadableTag("/Agri_Magazine.pdf", "Agri_Magazine");
                }}
                className="flex gap-2 py-3.5 px-5 w-full justify-center group duration-200 items-center"
              >
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="21"
                    height="20"
                    viewBox="0 0 21 20"
                    fill="none"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M11.4166 3.25437C11.2039 3.25083 10.9505 3.25007 10.6428 3.25007H10.5591C9.17666 3.25007 8.21258 3.25156 7.48266 3.34631C6.77277 3.43847 6.39337 3.6074 6.12089 3.86496C6.09023 3.89395 6.06038 3.92379 6.0314 3.95446C5.77384 4.22693 5.6049 4.60633 5.51275 5.31623C5.41799 6.04615 5.4165 7.01023 5.4165 8.39263V11.6667C5.4165 13.02 5.41793 13.9637 5.50903 14.6796C5.59768 15.3762 5.76037 15.7503 6.00763 16.0201C6.05185 16.0684 6.09816 16.1147 6.14643 16.1589C6.41627 16.4062 6.7904 16.5689 7.48703 16.6575C8.20286 16.7486 9.14658 16.7501 10.4998 16.7501C11.8531 16.7501 12.7968 16.7486 13.5127 16.6575C14.2093 16.5689 14.5834 16.4062 14.8532 16.1589C14.9015 16.1147 14.9478 16.0684 14.992 16.0201C15.2393 15.7503 15.402 15.3762 15.4907 14.6795C15.5817 13.9637 15.5832 13.02 15.5832 11.6667V8.19043C15.5832 7.8828 15.5824 7.62943 15.5789 7.41669C14.9239 7.41583 14.3678 7.40897 13.9101 7.35487C13.3592 7.28976 12.8543 7.14741 12.4219 6.79259C12.2827 6.67831 12.155 6.55063 12.0407 6.41139C11.6859 5.97903 11.5436 5.47409 11.4784 4.9232C11.4243 4.46554 11.4175 3.90941 11.4166 3.25437ZM12.918 3.57888C12.9213 4.07132 12.9323 4.44423 12.9681 4.74712C13.0164 5.1564 13.1011 5.33898 13.2002 5.4598C13.2522 5.52309 13.3102 5.58113 13.3735 5.63307C13.4943 5.73222 13.6769 5.81687 14.0862 5.86525C14.3891 5.90105 14.762 5.912 15.2544 5.91535C15.0785 5.6487 14.7753 5.33616 14.1362 4.69707C13.4971 4.05803 13.1846 3.75479 12.918 3.57888ZM15.1968 3.63641L15.1065 3.54598C14.4173 2.85627 13.939 2.37753 13.3315 2.09652C13.2395 2.05397 13.1458 2.01518 13.0507 1.98022C12.4224 1.74933 11.7456 1.74962 10.7707 1.75003L10.6428 1.75007H10.5591L10.5063 1.75007C9.18911 1.75005 8.12733 1.75004 7.28956 1.85879C6.42061 1.9716 5.68533 2.2126 5.09048 2.77489C5.03937 2.8232 4.98964 2.87294 4.94133 2.92405C4.37903 3.5189 4.13803 4.25417 4.02523 5.12312C3.91647 5.96089 3.91649 7.02267 3.9165 8.33986L3.9165 8.39263V11.6667L3.9165 11.7183C3.91649 13.0078 3.91647 14.0473 4.02103 14.8689C4.12942 15.7206 4.36081 16.4432 4.90171 17.0335C4.97542 17.114 5.0526 17.1912 5.13304 17.2649C5.72334 17.8058 6.44593 18.0372 7.29766 18.1455C8.11925 18.2501 9.15873 18.2501 10.4482 18.2501H10.4998H10.5515C11.8409 18.2501 12.8804 18.2501 13.702 18.1455C14.5537 18.0372 15.2763 17.8058 15.8666 17.2649C15.9471 17.1912 16.0243 17.114 16.098 17.0335C16.6389 16.4432 16.8703 15.7206 16.9787 14.8689C17.0832 14.0473 17.0832 13.0078 17.0832 11.7184V11.6667V8.19043L17.0832 8.06258C17.0836 7.08759 17.0839 6.41085 16.853 5.78255C16.8181 5.68742 16.7793 5.59375 16.7367 5.50177C16.4557 4.89423 15.977 4.4159 15.2873 3.72677L15.1968 3.63641ZM10.4998 8.41681C10.9141 8.41681 11.2498 8.7526 11.2498 9.16681V12.3562L12.0528 11.5531C12.3457 11.2603 12.8206 11.2603 13.1135 11.5531C13.4064 11.846 13.4064 12.3209 13.1135 12.6138L11.0302 14.6971C10.7373 14.99 10.2624 14.99 9.96951 14.6971L7.88617 12.6138C7.59328 12.3209 7.59328 11.846 7.88617 11.5531C8.17907 11.2603 8.65394 11.2603 8.94683 11.5531L9.74984 12.3562V9.16681C9.74984 8.7526 10.0856 8.41681 10.4998 8.41681Z"
                      fill="#22282F"
                      className="fill-[#22282F] group-hover:fill-white"
                    />
                  </svg>
                </span>
                Download the overview report
              </WhiteBlackbtn> */}
            </div>
            <div>
              <h2 className="text-jade-50 text-size-21 md:text-2xl font-extrabold mt-8">
                Video Highlights
              </h2>
              <div className="flex flex-col md:flex-row gap-8 [&>*]:flex-1 mt-4">
                {/* <VideoBox poster={"./visit-related-04.png"} /> */}
                <iframe
                  height="242"
                  src="https://www.youtube.com/embed/DsstTsvu12o"
                  title="Hon. Phillip K. Harsama, officially opens the 2023 Agri Africa Expo and Conference"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
                <iframe
                  height="242"
                  src="https://www.youtube.com/embed/-XAsZ5ZBADI"
                  title="2023 Expo &amp; Conference Reel"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
            <div>
              {tastimonialCarousal?.length > 0 && (
                <>
                  <div className="text-center pt-8 px-10">
                    <h2 className="text-size-15 font-extrabold text-jade-50 text-center ">
                      Our happy stakeholders
                    </h2>
                  </div>
                  <Carousel
                    className="rounded-xl lg:w-[600px] w-full py-12  lg:ml-10 text-black"
                    prevArrow={theme.carousel.defaultProps.prevArrow}
                    nextArrow={theme.carousel.defaultProps.nextArrow}
                    navigation={theme.carousel.defaultProps.navigation}
                    autoplay={true}
                  >
                    {tastimonialCarousal.map((x, i) => (
                      <div
                        key={i}
                        className="lg:relative h-full w-full grid place-items-center text-black"
                      >
                        <div className=" flex-col flex justify-center  lg:w-[400px]">
                          <div className="flex flex-col justify-center gap-2 items-center ">
                            <img
                              src={x.document}
                              alt="image 1"
                              className="h-24 w-24 object-cover justify-center flex rounded-full "
                            />
                            <div className="flex flex-col px-10">
                              <p className="text-xl font-serif mb-3 text-center slider-title ">
                                {x.title}
                              </p>
                              <p className="text-center">{x.description}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </Carousel>{" "}
                </>
              )}
            </div>
          </div>
          <div className="mt-8">
            <Free_Ticket_Visitor />
          </div>
        </article>
      </div>
    </>
  );
};

const FloorPlan = () => {
  const [imgUrl, setImgUrl] = useState("");

  const getFloorplanImage = async () => {
    const res = await getFloorplanImg();
    console.log(res);
    if (res.data) {
      setImgUrl(res.data.imgUrl);
    }
  };

  useEffect(() => {
    getFloorplanImage();
  }, []);

  const handlegetFloorplanPdf = async () => {
    const res = await getFloorplanPdf();
    console.log(res);
    let url = "";
    if (res.data) {
      url = res.data.url;
    } else {
      notify("No upcomming exibition!!");
      return;
    }
    console.log(url);
    // to open in new tab
    window.open(url, "_blank");

    // to direct dwonload if c
    // const link = document.createElement("a");
    // link.href = url;
    // link.setAttribute("download", "floor_plan.pdf"); // optional filename
    // document.body.appendChild(link);
    // link.click();
    // link.remove();
  };

  return (
    <>
      <div>
        <article className="bg-white px-5 pt-10 pb-2.5 md:p-10 lg:px-11 lg:py-12">
          <div className="text-jade-50 font-extrabold">
            <h2 className="text-2xl ">2025 Event Floor Plan</h2>
            <h3 className="text-lg mt-5 leading-10"></h3>
          </div>
          <div className="mt-4">
            {imgUrl ? (
              <img src={imgUrl} width={"100%"} height={"100%"} />
            ) : (
              <>No upcomming exibition!!</>
            )}
          </div>
        </article>
        <div className="mt-8">
          {imgUrl && (
            <GreenButton
              onClick={handlegetFloorplanPdf}
              type="button"
              className="flex gap-2 py-3 px-5 ml-auto mt-4 align-center w-full text-center align-center justify-center"
            >
              Download 2025 Event Floor Plan
            </GreenButton>
          )}
        </div>
      </div>
    </>
  );
};

const ExhibitOverview = () => {
  return (
    <>
      <div>
        <article className="bg-white px-5 pt-10 pb-2.5 md:p-10 lg:px-11 lg:py-12">
          <div className="text-jade-50 font-extrabold">
            <h2 className="text-2xl ">Overview</h2>
            <h3 className="text-lg mt-5 leading-10">
              Value Chains & Exhibition categories
            </h3>
          </div>
          <div className="mt-4">
            <p className="text-sm md:text-base">
              Take Your place at Africa’s leading gathering of key players in
              government, agricultural technology & practices, as well as
              producers of all scales across numerous agricultural value chains.
            </p>
            <div className="">
              <ExhibitOverviewTabCards />
            </div>
          </div>
          <div className="mt-4 md:mt-11">
            <h3 className="text-lg text-jade-50 font-extrabold leading-10">
              Why Exhibit?
            </h3>
            <p className="mt-4">
              For too long, farming has rarely been perceived as an empowering
              or aspirational vocation. Yet, true wealth is locked in the
              African soil. At Agri-Africa, we are determined to rewrite this
              narrative.
            </p>
          </div>
          <div className="bg-[url('/exbhibit-overview-related-bg.png')] bg-no-repeat bg-cover py-9 px-3.5 ms:px-6 md:px-11 text-white mt-4 md:mt-7">
            <h3 className="text-lg font-extrabold leading-10">
              Download the 2025 Brochure
            </h3>
            <ExhibitForm />
          </div>
        </article>
        <div className="bg-white md:bg-inherit px-5 md:px-0 md:mt-8 pb-7 md:pb-0">
          <Free_Ticket_Exhibitor />
        </div>
      </div>
    </>
  );
};
const ExhibitExpoBoastTab = () => {
  return (
    <div>
      <article className="bg-white px-5 pt-10 pb-2.5 md:p-10 lg:px-11 lg:py-12">
        <div className="[&>*]:mt-5 md:[&>*]:mt-8 text-sm md:text-base">
          <div className="[&>*]:mt-3 md:[&>*]:mt-4 md:first:mt-0">
            <h2 className="text-2xl text-jade-50 font-extrabold leading-10">
              Much Much more than an expo
            </h2>
            <p>
              For too long, farming has rarely been perceived as an empowering
              or aspirational vocation. At Agri-Africa, we are determined to
              rewrite this narrative. We are doing this by discovering
              weaknesses within agricultural value chains and collaborating with
              innovative partners to solve these challenges.
            </p>
            <p>Specifically, we have identified four major themes.</p>
            <ol className="list-decimal list-inside">
              <li>Lack of quality and standards. </li>
              <li>Poor/wasteful production </li>
              <li>Poor organization of producers </li>
              <li>Lack of usable data</li>
            </ol>
            <p>
              Through meaningful partnerships, reciprocal value exchange and
              innovative practice we aim to release the wealth locked in the
              African soil. This value will benefit producers and suppliers
              within the value chain, and ultimately, lead to a greater food
              security.
            </p>
          </div>
          <TablistOverviewExhibit />
        </div>
      </article>
      <div className="mt-8">
        <Free_Ticket_Exhibitor />
      </div>
    </div>
  );
};

const B2bMeeting = () => {
  return (
    <div className="">
      <article className="bg-white px-5 md:p-10 lg:px-11  ">
        <B2BmettingForm />
      </article>
    </div>
  );
};

const ExhibitorLIst = () => {
  return (
    <div className="">
      <article className="bg-white px-5 md:p-10 lg:px-11 lg:pt-20 ">
        <h2 className="text-jade-50 text-size-21 md:text-2xl font-extrabold">
          Exhibitors List
        </h2>
        <p>
          Exhibitors at the{" "}
          <span className="text-jade-50 font-bold">
            {" "}
            2025 Africa International Agricultural Expo
          </span>
        </p>
        <TablistExhibitorList />
      </article>
    </div>
  );
};

const Top9Innovation = () => {
  return (
    <div className="">
      <article className="bg-white px-5 md:p-10 lg:px-11 lg:pt-20 ">
        <h2 className="text-jade-50 text-size-21 md:text-2xl font-extrabold">
          Top 9 Innovations
        </h2>
        <div className="mt-7">
          <div className="md:grid md:gap-x-4 gap-y-4 md:gap-y-8 md:grid-cols-3 block py-10">
            <Blogcard
              width={"100%"}
              slice={100}
              limit={9}
              page={"innovations"}
            />
          </div>
        </div>
      </article>
    </div>
  );
};

const Seminar = () => {
  return (
    <div className="">
      <article className="bg-white px-10 py-10 pb-14">
        <h2 className="text-jade-50 text-size-21 md:text-2xl font-extrabold">
          Seminar List
        </h2>
        <SeminarTabList />
      </article>
    </div>
  );
};

export {
  B2bMeeting,
  ExhibitExpoBoastTab,
  ExhibitOverview,
  FloorPlan,
  Overview,
  PartnersTab,
  PerformanceTab,
  WhyAttendTab,
  ExhibitorLIst,
  Top9Innovation,
  Seminar,
};
