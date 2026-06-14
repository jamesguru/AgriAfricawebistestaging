"use client";
import { Form, useFormik } from "formik";
import React, { useState, useEffect, useRef } from "react";
import { array, object, string } from "yup";
import { FlagArray } from "@/components/Flags/Flags";
import Location from "../../../components/Location/Location";
import {
  getCities,
  getCountries,
  getExhibitos,
  getIndividualSeminar,
  getState,
  getTimeSlot,
} from "@/utils";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { SeminarReg } from "@/utils";
import { usePathname } from "next/navigation";
import { GreenButton } from "@/components/Buttons/Buttons";
import Skeleton from "react-loading-skeleton";
const SeminarForm = () => {
  const toastId = useRef(null);

  const router = usePathname();

  const pathParts = router.split("/");
  const lastPart = pathParts[pathParts.length - 1];

  const notify = (message) => {
    toastId.current = toast(message, {
      type: toast.TYPE.DEFAULT,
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
  const [selectedPhoneCode, setSelectedPhoneCode] = useState({
    flag: <span></span>,
    dialCode: "",
  });
  const [selectedExhi, setSelectedExhi] = useState({
    firstName: "",
    lastName: "",
  });
  const [phoneCodeDropDown, setPhoneCodeDropDown] = useState(false);
  const [exhiDropDown, setExhiDropDown] = useState(false);

  const [isLoading, setisLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchQueryExhibitor, setSearchQueryExhibitor] = useState("");
  const [seminarData, setSeminarData] = useState();

  const [country, setCountry] = useState({
    status: false,
    data: [],
    message: "processing ...",
  });

  const [exhibitor, setExhibitor] = useState({
    status: false,
    data: [],
  });

  const [timeSlot, setTimeSlot] = useState({
    status: false,
    data: [],
  });

  const [state, setState] = useState({
    status: false,
    data: [],
    message: "processing ...",
  });

  const [city, setCity] = useState({
    status: false,
    data: [],
    message: "processing ...",
  });

  const [isSeminarDataLoading, setIsSeminarDataLoading] = useState(true);

  async function fetchCountries() {
    let countriesData = {
      status: false,
      data: [],
      message: "processing ...",
    };
    try {
      countriesData = await getCountries();
    } catch (e) {}

    setCountry({
      ...countriesData,
    });
  }

  async function getSeminarData() {
    try {
      const response = await getIndividualSeminar({ code: lastPart });
      setSeminarData(response?.data);
    } catch (e) {}
    setIsSeminarDataLoading(false);
  }

  useEffect(() => {
    fetchCountries();
    getSeminarData();
  }, []);

  const filteredFlagArray = FlagArray.filter((e) => {
    const lowerCaseQuery = searchQuery.toLowerCase();
    return (
      e.country.toLowerCase().includes(lowerCaseQuery) ||
      e.dialCode.includes(searchQuery)
    );
  });

  const sortedFlags = filteredFlagArray.slice().sort((a, b) => {
    return a.dialCode.localeCompare(b.dialCode);
  });

  async function onSubmit(values) {
    // console.log(values);
    try {
      notify("Processing .. !");
      setisLoading(true);
      const formData = { ...values, seminarCode: lastPart };
      // console.log(formData, "======================>");
      const registerVisitor = await SeminarReg(formData);
      // console.log(registerVisitor);
      updateNotify(registerVisitor.message, true);
      setSelectedPhoneCode({
        flag: <span></span>,
        dialCode: "",
      });
      document.querySelector("form").reset();
      setisLoading(false);
    } catch (e) {
      updateNotify(e.message, false);
    }
    document.querySelector("form").reset();
    setisLoading(false);
  }

  const ContactSchema = object().shape({
    firstName: string()
      .trim("Please Enter First Name")
      .required("Please Enter First Name")
      .min(2, "First Name must have atleast 2 character")
      .max(30, "Too long"),
    lastName: string()
      .trim("Please Enter Last Name")
      .required("Please Enter Last Name"),
    email: string()
      .required("Please Enter Email")
      .trim("Please Enter Email")
      .email("Invalid Email Format. Please try again."),

    phoneCode: string().required("Please Choose Country Code"),
    phone: string()
    .required("Please Enter Phone Number")
    .min(9, "Enter Valid Phone Number")
    .max(12, "Enter Valid Phone Number"),
    companyName: string().required("Please Enter Company Name"),
    countryId: string().required("Please Choose Country"),
    provinceId: string(),
    cityId: string(),
  });

  const {
    handleSubmit,
    handleBlur,
    values,
    handleChange,
    errors,
    touched,
    dirty,
    setErrors,
    setFieldValue,
    setValues,
  } = useFormik({
    validationSchema: ContactSchema,

    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      phoneCode: "",
      phone: "",
      companyName: "",
      countryId: "",
      provinceId: "",
      cityId: "",
    },

    onSubmit: async (values, { resetForm }) => {
      event?.preventDefault();
      onSubmit(values);
      // console.log("=======", values);
      resetForm();
    },
  });

  return (
    <div className=" md:py-16 py-12 ">
      <div className="bg-white md:px-[72px] px-5 md:py-6 py-12 relative z-50 md:-mt-44 -mt-32">
        <div
          className={` 
              flex flex-col  w-full mb-5   items-center border border-green-700   hover:bg-gray-100 dark:border-gray-700  dark:hover:bg-gray-700 `}
        >
          <div className="flex flex-col p-4 pt-5 px-4 leading-normal justify-start items-start w-full">
            <div className="">
              <h5
                className={
                  "text-xl font-bold tracking-tight text-green-700 dark:text-white"
                }
              >
                Topic :{" "}
                {isSeminarDataLoading ? (
                  <Skeleton width={"100px"} />
                ) : (
                  seminarData?.topic
                )}
              </h5>
              <span className="p-0.5 text-primary-blue font-bold" type="button">
                Time:{" "}
                {isSeminarDataLoading ? (
                  <Skeleton width={"100px"} />
                ) : (
                  seminarData?.time.toUpperCase()
                )}
              </span>
            </div>
            <div className="mt-4 space-y-1">
              <h2 className="text-2xl border-b-[2px] mb-5 border-blue-gray-100 font-semibold w-full">
                BRIEF SUMMARY
              </h2>
              <p className={` font-normal text-gray-700 dark:text-gray-400 `}>
                {isSeminarDataLoading ? (
                  <>
                    <Skeleton width={"500px"} />
                    <Skeleton width={"400px"} />
                    <Skeleton width={"300px"} />
                  </>
                ) : (
                  seminarData?.description
                )}
              </p>
            </div>
            
          </div>
          <div className="bg-lime-300/50 w-full p-2 justify-center flex">
            <p className="">To register, please contact us at <span className="text-green-700 hover:underline cursor-pointer">+254 790 888333</span> or email to <span className="text-green-700 hover:underline cursor-pointer">expo@agriexpo.africa</span></p>
            </div>
        </div>
        {/* <h3 className="text-2xl font-extrabold tracking-[2.4px] uppercase text-primary-blue pb-4 mt-10">
          Seminar Registration Form
        </h3>
        <p className="text-base font-normal text-[#5F6062] pb-8 max-w-2xl">
          Join the 4-day agribusiness fest! We are a community that leverages
          innovation, technology, and business connections to unlock wealth in
          agriculture
        </p>
        <form className="space-y-4 mb-10" id="form" onSubmit={handleSubmit}>
          <div className="flex gap-4">
            <div className="relative mt-1 rounded-md sm:mt-0  w-full">
              <label className="block text-sm font-normal pb-[6px] text-burn-black">
                First Name*
              </label>
              <input
                type="text"
                name="firstName"
                onBlur={handleBlur}
                onChange={handleChange}
                id="firstName"
                placeholder="Enter Your First Name"
                minLength={2}
                maxLength={35}
                className={`rounded text-sm font-normal leading-5 p-[14px] text-gray bg-black/[1%] border border-black/[12%] w-full focus:ring-none focus:outline-none focus:ring-transparent focus:border-black/[12%]   ${
                  touched?.firstName && Boolean(errors?.firstName)
                    ? "border-red-600"
                    : " border border-black/[12%]"
                }`}
              />
              {touched?.firstName && Boolean(errors?.firstName) && (
                <div className="pointer-events-none absolute top-10  flex items-center right-3 ">
                  <svg
                    className="h-5 w-5 fill-red-600 ml-3"
                    x-description="Heroicon name: mini/exclamation-circle"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z"
                      clipRule="evenodd"
                    ></path>
                  </svg>
                </div>
              )}
              <p className="mt-2 text-red-500 text-sm">
                {touched?.firstName && Boolean(errors?.firstName)
                  ? errors.firstName
                  : ""}
              </p>
            </div>
            <div className="relative mt-1 rounded-md sm:mt-0  w-full">
              <label className="block text-sm font-normal pb-[6px] text-burn-black">
                Last Name*
              </label>
              <input
                type="text"
                name="lastName"
                onBlur={handleBlur}
                onChange={handleChange}
                id="lastName"
                placeholder="Enter Your Last Name"
                minLength={2}
                maxLength={35}
                className={`rounded text-sm font-normal leading-5 p-[14px] text-gray bg-black/[1%] border border-black/[12%] w-full focus:ring-none focus:outline-none focus:ring-transparent focus:border-black/[12%]   ${
                  touched?.lastName && Boolean(errors?.lastName)
                    ? "border-red-600"
                    : " border border-black/[12%]"
                }`}
              />
              {touched?.lastName && Boolean(errors?.lastName) && (
                <div className="pointer-events-none absolute top-10  flex items-center right-3 ">
                  <svg
                    className="h-5 w-5 fill-red-600 ml-3"
                    x-description="Heroicon name: mini/exclamation-circle"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z"
                      clipRule="evenodd"
                    ></path>
                  </svg>
                </div>
              )}
              <p className="mt-2 text-red-500 text-sm">
                {touched?.lastName && Boolean(errors?.lastName)
                  ? errors.lastName
                  : ""}
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 grid-cols-1 md:gap-8 gap-5 ">
            <div className="flex gap-6">
              <div className="relative mt-1 rounded-md sm:mt-0">
              <label className="block text-sm font-normal pb-[6px] text-burn-black">
                  Country Code*
                </label>
                <div className="relative">
                  <button
                    type="button"
                    name="phoneCode"
                    className={`relative w-32 rounded text-sm font-normal leading-5 ${
                      phoneCodeDropDown ? "p-0" : "p-[14px]"
                    } text-gray bg-black/[1%] 
                  border border-black/[12%] focus:ring-none focus:outline-none focus:ring-transparent focus:border-black/[12%] ${
                    touched?.phoneCode
                      ? selectedPhoneCode.dialCode === ""
                        ? "border-red-600"
                        : " border border-black/[12%]"
                      : null
                  }`}
                    aria-haspopup="listbox"
                    aria-expanded="false"
                    aria-labelledby="phone-code-dropdown"
                    onClick={() => {
                      setPhoneCodeDropDown(!phoneCodeDropDown);
                    }}
                    onBlur={handleBlur}
                    onChange={handleChange}
                  >
                    {phoneCodeDropDown ? (
                      <input
                        type="number"
                        placeholder="Search Code"
                        className="w-full  text-sm border-0 drop-shadow-sm p-[14px] appearance-none  focus:ring-none focus:outline-none focus:ring-transparent text-black"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onClick={(e) => {
                          e.stopPropagation();
                        }} // Prevent the dropdown from closing when clicking the input
                      />
                    ) : (
                      <span className="flex items-center">
                        {selectedPhoneCode.flag}
                        <span
                          className={`block truncate ${
                            selectedPhoneCode.dialCode !== "" ? "ml-3" : ""
                          }`}
                        >
                          {selectedPhoneCode.dialCode === ""
                            ? "Select Code"
                            : selectedPhoneCode.dialCode}
                        </span>
                      </span>
                    )}

                    <span
                      className="pointer-events-none absolute inset-y-0 right-0 ml-5 flex items-center pr-2"
                      onClick={() => setPhoneCodeDropDown(!phoneCodeDropDown)}
                    >
                      <svg
                        width="10"
                        height="6"
                        viewBox="0 0 10 6"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        onClick={() => setPhoneCodeDropDown(!phoneCodeDropDown)}
                      >
                        <path
                          d="M0.292893 0.292893C0.683416 -0.097631 1.31658 -0.097631 1.7071 0.292893L4.99999 3.58579L8.29288 0.292893C8.6834 -0.0976311 9.31657 -0.0976311 9.70709 0.292893C10.0976 0.683417 10.0976 1.31658 9.70709 1.70711L5.7071 5.70711C5.31657 6.09763 4.68341 6.09763 4.29289 5.70711L0.292893 1.70711C-0.0976309 1.31658 -0.0976309 0.683417 0.292893 0.292893Z"
                          fill="#6B7B80"
                          fillRule="evenodd"
                          clipRule="evenodd"
                        ></path>
                      </svg>
                    </span>
                  </button>

                  {phoneCodeDropDown && (
                    <>
                    <div className="absolute z-10 mt-1 max-h-56 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg  focus:outline-none sm:text-sm">
                      {sortedFlags.length > 0 &&  <div
                        className="flex justify-end"
                        onClick={() => setPhoneCodeDropDown(!phoneCodeDropDown)}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={1.5}
                          stroke="currentColor"
                          className="w-6 h-6"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      </div> }
                     
                      {sortedFlags.map((e) => (
                        <button
                          key={e.country}
                          onClick={() => {
                            setFieldValue("phoneCode", e.dialCode);
                            setSelectedPhoneCode({
                              ...e,
                            });
                            setPhoneCodeDropDown(false);
                          }}
                          className="text-gray-900 w-full text-left p-2 cursor-pointer"
                        >
                          <div className="flex items-center">
                            {e.flag}
                            <span className="font-normal ml-3 block truncate">
                              {e.dialCode}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                    </>
                  )}
                  <p className="mt-2 text-red-500 text-sm">
                    {touched?.phoneCode && Boolean(errors?.phoneCode)
                      ? errors.phoneCode
                      : ""}
                  </p>
                </div>
              </div>

              <div className="relative mt-1 rounded-md sm:mt-0  w-full">
                <label className="block text-sm font-normal pb-[6px] text-burn-black">
                  Phone Number*
                </label>
                <input
                  type="tel"
                  id="phone"
                  value={values.phone.replace(/\D/g, '')}
                  name="phone"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  minLength={9}
                  maxLength={12}
                  className={`rounded text-sm font-normal appearance-none leading-5 p-[14px] text-gray bg-black/[1%] border border-black/[12%] w-full focus:ring-none focus:outline-none focus:ring-transparent focus:border-black/[12%]   ${
                    touched?.phone && Boolean(errors?.phone)
                      ? "border-red-600"
                      : "border border-black/[12%]"
                  }`}
                  placeholder="Enter Your Phone Number"
                ></input>
                {touched?.phone && Boolean(errors?.phone) && (
                  <div className="pointer-events-none absolute top-10  flex items-center right-3 ">
                    <svg
                      className="h-5 w-5 fill-red-600 ml-3"
                      x-description="Heroicon name: mini/exclamation-circle"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z"
                        clipRule="evenodd"
                      ></path>
                    </svg>
                  </div>
                )}
                <p className="mt-2 text-red-500 text-sm">
                  {touched?.phone && Boolean(errors?.phone) ? errors.phone : ""}
                </p>
              </div>
            </div>
            <div className="relative mt-1 rounded-md sm:mt-0  w-full">
              <label className="block text-sm font-normal pb-[6px] text-burn-black">
                Email*
              </label>
              <input
                type="text"
                id="email"
                name="email"
                onChange={handleChange}
                onBlur={handleBlur}
                className={`rounded text-sm font-normal leading-5 p-[14px] text-gray bg-black/[1%] border border-black/[12%] w-full focus:ring-none focus:outline-none focus:ring-transparent focus:border-black/[12%]   ${
                  touched?.email && Boolean(errors?.email)
                    ? "border-red-600"
                    : " border border-black/[12%]"
                }`}
                placeholder="Enter Your Email Address"
              ></input>
              {touched?.email && Boolean(errors?.email) && (
                <div className="pointer-events-none absolute top-10  flex items-center right-3 ">
                  <svg
                    className="h-5 w-5 fill-red-600 ml-3"
                    x-description="Heroicon name: mini/exclamation-circle"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z"
                      clipRule="evenodd"
                    ></path>
                  </svg>
                </div>
              )}
              <p className="mt-2 text-red-500 text-sm">
                {touched?.email && Boolean(errors?.email) ? errors.email : ""}
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 grid-cols-1 md:gap-8 gap-5">
            <div className="relative mt-1 rounded-md sm:mt-0  w-full">
              <label className="block text-sm font-normal pb-[6px] text-burn-black">
                Company Name*
              </label>
              <input
                type="text"
                id="companyName"
                name="companyName"
                onChange={handleChange}
                onBlur={handleBlur}
                className={`rounded text-sm font-normal leading-5 p-[14px] text-gray bg-black/[1%] border border-black/[12%] w-full focus:ring-none focus:outline-none focus:ring-transparent focus:border-black/[12%]   ${
                  touched?.companyName && Boolean(errors?.companyName)
                    ? "border-red-600"
                    : " border border-black/[12%]"
                }`}
                placeholder="Enter Your Company Name"
              ></input>
              {touched?.companyName && Boolean(errors?.companyName) && (
                <div className="pointer-events-none absolute top-10  flex items-center right-3 ">
                  <svg
                    className="h-5 w-5 fill-red-600 ml-3"
                    x-description="Heroicon name: mini/exclamation-circle"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z"
                      clipRule="evenodd"
                    ></path>
                  </svg>
                </div>
              )}
              <p className="mt-2 text-red-500 text-sm">
                {touched?.companyName && Boolean(errors?.companyName)
                  ? errors.companyName
                  : ""}
              </p>
            </div>
            <Location
              data={{
                country,
                state,
                city,
                mainData: values,
              }}
              behavious={{
                stateStat: setState,
                cityState: setCity,
                mainStat: handleChange,
              }}
              touched={touched}
              errors={errors}
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`bg-moss-50 hover:bg-moss-60 border border-moss-50 hover:border-moss-60 text-white w-full py-2 px-4 text-center rounded-sm uppercase`}
          >
            submit
          </button>
        </form> */}
        <ToastContainer />
      </div>
    </div>
  );
};

export default SeminarForm;
