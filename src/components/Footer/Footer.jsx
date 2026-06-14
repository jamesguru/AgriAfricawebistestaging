"use client";
import React, { useRef, useState } from "react";
import Link from "next/link";
import { Youtube, Facebook, Linkdin, Instagram } from "@/assets/images";
import {
  RouteSelect,
  createDownloadBroucher,
  createSubscriberUsers,
} from "@/utils";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { getFloorplanPdf } from "../../utils/api/api";

export const Footer = () => {
  const toastId = useRef(null);

  const notify = (message) => {
    toastId.current = toast(message, {
      type: toast.TYPE.INFO,
      autoClose: false,
      position: "bottom-right",
    });
  };
  const updateNotify = (message, status) =>
    toast.update(toastId.current, {
      type: status ? toast.TYPE.SUCCESS : toast.TYPE.ERROR,
      autoClose: 1000,
      render: message,
    });

  const [exhibitData, setExhibitData] = useState({
    email: "",
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [emailError, setEmailError] = useState("");

  function handleStateChange(e) {
    let { name, value } = e.target;
    setEmailError("");

    if (e.target.type === "file") {
      value = e.target.files[0];
    }

    setExhibitData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  }

  async function onClickSubmitDownload(e) {
    e.preventDefault();

    // Regex for email validation
    const emailRegex =
      /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;

    // Resetting any previous errors
    setEmailError("");

    // Validation for empty and invalid email
    if (!exhibitData.email) {
      setEmailError("Please enter an email address");
      return;
    } else if (!emailRegex.test(exhibitData.email)) {
      setEmailError("Please enter a valid email");
      return;
    }

    // Notify user of processing
    notify("Processing your request .. !");
    setIsProcessing(true);

    const postData = { ...exhibitData, type: "SUBSCRIBER" };

    try {
      // API call to create subscriber
      const response = await createSubscriberUsers(postData);

      if (response.status) {
        updateNotify(response.message, true); // Notify success
        setExhibitData({ email: "" }); // Clear input field
      } else {
        updateNotify(response.message, false); // Notify failure
      }
    } catch (error) {
      // Handle any unexpected errors
      updateNotify("Something went wrong. Please try again later.", false);
    }

    // Reset processing state
    setIsProcessing(false);
  }

  const handleDownloadFile = async () => {
    console.log("RES");
    const postData = { type: "BROCHURE" };
    try {
      const reponse = await createDownloadBroucher(postData);
      console.log(reponse, "RES");
    } catch (error) {
      console.log(error);
    }
    setIsProcessing(false);
  };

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
      <footer className="bg-FooterImage bg-no-repeat w-full bg-cover bg-center text-white">
        <div className="container mx-auto">
          <div>
            <div className="mx-auto grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8 pt-20 items-end">
              <div className="max-w-2xl lg:col-span-7">
                <h5 className="text-2xl font-semibold leading-8 mb-2 ">
                  Subscribe to our newsletter
                </h5>
                <p className="pb-5">
                  Don't miss any more news when it comes to Agri Africa.
                  Subscribe today to hear it first and get exclusive perks.
                </p>
              </div>
              <form className="w-full max-w-md lg:col-span-5 lg:pt-2">
                <div className="flex">
                  <label htmlFor="email-address" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="email-address"
                    name="email"
                    type="email"
                    value={exhibitData.email}
                    onChange={handleStateChange}
                    autoComplete="email"
                    required
                    className="focus:border-transparent focus:ring-0 flex-auto bg-white/70 px-4 py-3 text-black/50 focus:outline-none text-xs leading-5"
                    placeholder="Please enter email address"
                  />
                  <button
                    type="submit"
                    onClick={(e) => {
                      if (emailError == "") {
                        onClickSubmitDownload(e);
                      }
                    }}
                    disabled={isProcessing || emailError !== ""}
                    className="flex-none bg-moss-50 px-5 py-3 text-xs font-medium uppercase"
                  >
                    Subscribe
                  </button>
                  <ToastContainer />
                </div>
                {emailError && <div className="text-red-500">{emailError}</div>}
              </form>
            </div>
            <div className="pt-16 pb-12 space-y-5">
              <p className="text-2xl font-semibold leading-8 mb-2 ">
                Agri Africa Expo and Conference
              </p>
              <div className="grid md:grid-cols-4 sm:grid-cols-2 grid-cols-1 ">
                <div>
                  <h6 className="text-lg font-semibold pb-4 leading-6">
                    Attend
                  </h6>
                  <ul className="text-base sm:pb-0 pb-10">
                    <li className="pb-2">
                      <Link href={RouteSelect.expo.page} className="leading-5">
                        Expo info
                      </Link>
                    </li>
                    <li className="pb-2">
                      <Link
                        href={RouteSelect.exhibitors.page}
                        className="leading-5"
                      >
                        Exhibitors & Products
                      </Link>
                    </li>
                    {/* <li className="sm:pb-2">
                      <Link href="/" className="leading-5">
                        Countries
                      </Link>
                    </li> */}
                  </ul>
                </div>
                <div>
                  <h6 className="text-lg font-semibold pb-4 leading-6">
                    Exhibit
                  </h6>
                  <ul className="text-base sm:pb-0 pb-10">
                    <li className="pb-2">
                      <Link
                        href={RouteSelect.exhibitors.register}
                        className="leading-5"
                      >
                        Register
                      </Link>
                    </li>
                    <li className="pb-2">
                      <button
                        className="leading-5"
                        onClick={handlegetFloorplanPdf}
                      >
                        {/* <Link
                        href="/floor_plan.pdf"
                        target="_blank"
                        download={true}

                      > */}
                        Event Floor Plan
                        {/* </Link> */}
                      </button>
                    </li>
                    <li
                      className="sm:pb-2 cursor-pointer"
                      // onClick={handleDownloadFile}
                    >
                      <span
                        // href="/Agri_Magazine.pdf"
                        // target="_blank"
                        // download={true}
                        className="leading-5"
                      >
                        Download Brochure
                      </span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h6 className="text-lg font-semibold pb-4 leading-6 md:pt-0 sm:pt-6">
                    Get involved
                  </h6>
                  <ul className="text-base sm:pb-0 pb-10">
                    <li className="pb-2">
                      <Link
                        href={RouteSelect.contactUs.page}
                        className="leading-5"
                      >
                        Partner with us
                      </Link>
                    </li>
                    <li className="pb-2">
                      <Link href="/contact-us" className="leading-5">
                        Volunteer
                      </Link>
                    </li>
                    <li className="sm:pb-2">
                      <Link href="/contact-us" className="leading-5">
                        Become a member
                      </Link>
                    </li>
                  </ul>
                </div>
                <div>
                  <h6 className="text-lg font-semibold pb-4 leading-6 md:pt-0 sm:pt-6">
                    Important Links
                  </h6>
                  <ul className="text-base">
                    <li className="pb-2">
                      <span
                        className="cursor-pointer"
                        onClick={() => {
                          const url = "https://agriexpo.africa/terms-condition";
                          window.open(url, "_blank", "noopener,noreferrer");
                        }}
                      >
                        Terms and Conditions
                      </span>
                    </li>
                    <li className="pb-2 cursor-pointer">
                      <span
                        onClick={() => {
                          const url = "https://agriexpo.africa/privacy-policy";
                          window.open(url, "_blank", "noopener,noreferrer");
                        }}
                      >
                        Privacy Policy
                      </span>
                    </li>
                    <li className="sm:pb-2">
                      <Link href={RouteSelect.faqs.page} className="leading-5">
                        FAQs
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="pt-2 pb-12 space-y-5">
              <p className="text-2xl font-semibold leading-8 mb-2 ">
                Contact Us
              </p>
              <div className="text-lg flex flex-col gap-1">
                <div>
                  Tel. No.:{" "}
                  <span className="cursor-pointer hover:text-yellow-200 hover:underline">
                    +254 790 888333
                  </span>
                </div>
                <div>
                  Email:{" "}
                  <span className="cursor-pointer hover:text-yellow-200 hover:underline">
                    expo@agriexpo.africa
                  </span>
                </div>
                <div>
                  Website:{" "}
                  <span className="cursor-pointer hover:text-yellow-200 hover:underline">
                    www.agriexpo.africa
                  </span>
                </div>
                <div>
                  Physical address:
                  <span className="cursor-pointer hover:text-yellow-200 hover:underline">
                    {" "}
                    Arbor House, Aboretum Drive, Nairobi, Kenya
                  </span>
                </div>
              </div>
            </div>
            <hr />
            <div className="sm:flex justify-between py-7">
              <p className="text-white text-[13px] opacity-80 sm:pb-0 pb-8">
                Copyright © {new Date().getFullYear()} Agri Africa Limited. All
                rights reserved
              </p>
              <div className="flex gap-8 cursor-pointer">
                <span
                  onClick={() => {
                    const url =
                      "https://www.facebook.com/profile.php?id=100083074035599";
                    window.open(url, "_blank", "noopener,noreferrer");
                  }}
                >
                  <img src={Facebook} className="opacity-60" alt="Facebook" />
                </span>
                <span
                  onClick={() => {
                    const url =
                      "https://instagram.com/agriafrica_ltd?igshid=MXhyYmQwNWl3NHB0eA%3D%3D&utm_source=qr";
                    window.open(url, "_blank", "noopener,noreferrer");
                  }}
                >
                  <img src={Instagram} className="opacity-60" alt="Instagram" />
                </span>
                <span
                  onClick={() => {
                    const url =
                      "https://www.youtube.com/@agriafricaexhibition8976";
                    window.open(url, "_blank", "noopener,noreferrer");
                  }}
                >
                  <img src={Youtube} className="opacity-60" alt="Youtube" />
                </span>
                <span
                  onClick={() => {
                    const url =
                      "https://www.linkedin.com/company/agri-africa-exhibition-limited/";
                    window.open(url, "_blank", "noopener,noreferrer");
                  }}
                >
                  <img src={Linkdin} className="opacity-60" alt="Linkdin" />
                </span>
              </div>
            </div>
          </div>
          <div className="w-full flex  text-xs pb-4">
            <span>
              Developed By{" "}
              <a
                rel="nofollow"
                className="underline cursor-pointer"
                onClick={() => {
                  const url = "https://www.excellentwebworld.com/";
                  window.open(url, "_blank", "noopener,noreferrer");
                }}
              >
                Excellent Web World
              </a>
            </span>
          </div>
        </div>
      </footer>
    </>
  );
};
export default Footer;
