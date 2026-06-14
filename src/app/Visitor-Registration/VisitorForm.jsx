"use client";

import { GreenButton } from "@/components/Buttons/Buttons";
import {
  downloadPDF,
  getCountries,
  saveVisitors,
  representativeTitle,
  RouteSelect,
  EmailValidate,
} from "@/utils";
import { memo, useEffect, useRef, useState } from "react";
import VisitorInterest from "./VisitorInterest";
import Location from "@/components/Location/Location";
import { FlagArray } from "@/components/Flags/Flags";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useFormik } from "formik";
import { array, object, string } from "yup";
import TikMArkIcon from "../../../public/right.svg";
import { useRouter } from "next/navigation";

const VisitorForm = function () {
  const toastId = useRef(null);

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

  const [vistorInformation, setVisitorInformation] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneCode: "",
    companyCategoryIds: [],
    phone: "",
    companyName: "",
  });

  const [selectedPhoneCode, setSelectedPhoneCode] = useState({
    flag: <span></span>,
    dialCode: "",
  });
  const [isTermsCondition, setIsTermsCondition] = useState(false);
  const [isReceivedNewsLatter, setisReceivedNewsLatter] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [phoneCodeDropDown, setPhoneCodeDropDown] = useState(false);
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);
  const [isLoading, setisLoading] = useState(false);
  const [responseArrived, setResponseArrived] = useState(false);
  const [responseMessage, setResponseMessage] = useState("");
  const [emailError, setEmailError] = useState("");

  const [country, setCountry] = useState({
    status: false,
    data: [],
    message: "processing ...",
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

  async function fetchCountries() {
    let countriesData = {
      status: false,
      data: [],
      message: "processing ...",
    };

    try {
      countriesData = await getCountries();
      console.log(countriesData, "countriesData");

      // Move Kenya to the top
      const kenya = countriesData.data.find(
        (country) => country.name.toLowerCase() === "kenya"
      );
      const otherCountries = countriesData.data.filter(
        (country) => country.name.toLowerCase() !== "kenya"
      );

      countriesData.data = kenya ? [kenya, ...otherCountries] : otherCountries;
      console.log(kenya, "kenya");
    } catch (e) {
      console.error("Failed to fetch countries:", e);
    }

    setCountry({
      ...countriesData,
    });
  }

  async function onClickVisitor(values) {

    setisLoading(true);
    try {
      const validateEmail = await EmailValidate(values.email);

      console.log("KKK", validateEmail);

      if (!validateEmail?.success) {
        notify(validateEmail?.message);
        setisLoading(false);
        return;
      }

      notify("Processing .. !");
      console.log(values, "==============================u");
      let data = { ...values };
      if (values.companyName == "") {
        data.companyName = null;
      }
      console.log(data);

      const registerVisitor = await saveVisitors(data);
      if (registerVisitor) {
        setResponseArrived(true);
        scrollTo({ top: 100 });
        setResponseMessage(registerVisitor?.message);
        setisLoading(false);
        toast.update(toastId.current, {
          type: toast.TYPE.DEFAULT,
          autoClose: 1,
          render: "Processing Your request",
        });
      }
      document.querySelector("form").reset();
      setVisitorInformation({
        firstName: "",
        lastName: "",
        email: "",
        companyCategoryIds: [],
        phone: "",
        phoneCode: "",
        companyName: "",
      });
      setSelectedPhoneCode({
        flag: <span></span>,
        dialCode: "",
      });
      setIsTermsCondition(false);
      setIsFormSubmitted(true);
    } catch (e) {
      setisLoading(false);
      updateNotify(e.message, false);
    }
    setisLoading(false);
  }

  useEffect(() => {
    fetchCountries();
    setIsFormSubmitted(false);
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

  const router = useRouter();

  const UserBasicSchema = object().shape({
    title: string().required("Please Choose Title").trim("Please Choose Title"),
    firstName: string()
      .trim("Please Enter First Name")
      .required("Please Enter First Name")
      .min(2, "First Name must have atleast 2 character")
      .max(30, "Too long")
      .matches(/^[a-zA-Z ]+$/, "Only alphabetic characters are allowed"),
    lastName: string()
      .trim("Please Enter Last Name")
      .required("Please Enter Last Name")
      .matches(/^[a-zA-Z ]+$/, "Only alphabetic characters are allowed"),
    email: string()
      .required("Please Enter Email")
      .trim("Please Enter Email")
      .email("Invalid Email Format."),
    phoneCode: string().required("Please Choose Country code"),
    phone: string()
      .required("Please Enter Phone Number")
      .min(9, "Enter Valid Phone Number")
      .max(12, "Enter Valid Phone Number"),
    companyName: string(),
    countryId: string().required("Please Choose Country"),
    // companyCategoryIds: array()
    //   .of(string())
    //   .required(" You have to choose atleast 3 Interests.")
    //   .min(3, " You have to choose minimum 3 Interests.")
    //   .max(6, " You can choose maximum 6 Interests."),
    designation: string(),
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
    validationSchema: UserBasicSchema,

    initialValues: {
      title: "",
      firstName: "",
      lastName: "",
      email: "",
      phoneCode: "",
      phone: "",
      countryId: "",
      provinceId: "",
      cityId: "",
      companyCategoryIds: [],
      companyName: "",
      isReceivedNewsLatter: isReceivedNewsLatter,
      otherInterest: "",
      designation: "",
    },

    onSubmit: async (values, { resetForm }) => {
      event?.preventDefault();
      console.log("emailError=======", emailError);
      console.log("emailError", emailError);
      if (isTermsCondition) {
        if (!emailError) {
          onClickVisitor(values);
        }
      } else {
        notify("Processing Your request ..dsffgfgffdfd!");
        updateNotify("Agreeing terms & condition is mandatory", false);
        return;
      }
    },
  });

  const handleEmailValidate = async (value, e) => {
    console.log(value, "-------------");
    const response = await EmailValidate(value);
    console.log(response);
    if (!response.success) {
      if (response.message !== "Not found") {
        setErrors({ email: response.message });
        setEmailError(response.message);
      }
    } else {
      setEmailError("");
    }
  };

  async function onChangeCountry(e) {
    const selectedOption = e.target.options[e.target.selectedIndex];
    const attributeValue = selectedOption.getAttribute("data-countryid");

    const selectedCountyPhone = sortedFlags.find(
      (flag) => flag.country === selectedOption.getAttribute("data-name")
    );
    setFieldValue("phoneCode", selectedCountyPhone.dialCode);
    setSelectedPhoneCode({
      ...selectedCountyPhone,
    });
    handleChange(e);
  }

  return (
    <form onSubmit={handleSubmit} id="form" noValidate>
      <div className="bg-white md:px-[72px] px-5 md:py-16 py-12 relative z-40  0 md:-mt-44 -mt-32">
        {responseArrived ? (
          <div className="justify-center w-full">
            <p className="text-primary-blue text-xl font-bold capitalize">
              {responseMessage}
            </p>
            <div className="flex justify-center w-full">
              <button
                className={`bg-moss-50 hover:bg-moss-60 border my-4 p-2 font-bold border-moss-50 hover:border-moss-60 flex items-center gap-2 text-base text-center justify-center text-white`}
                onClick={() => router.push("/visit")}
              >
                <span>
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
                      d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
                    />
                  </svg>
                </span>
                Back to Explore
              </button>
            </div>
          </div>
        ) : (
          <>
            <h3 className="text-2xl font-extrabold tracking-[2.4px] uppercase text-primary-orange pb-4">
              Visitor Registration
            </h3>
            <p className="text-base font-normal text-[#5F6062] pb-8 max-w-2xl">
              Join the 4-day agri business fest! We are a community that
              leverages innovation, technology, and business connections to
              unlock wealth in agriculture
            </p>
            <div className="md:gap-8 lg:flex gap-5 w-full md:pb-8 pb-5">
              <div className="md:flex gap-6">
                <div className="relative mt-1 md:w-full xl:max-w-[279px] rounded-md sm:mt-0 ">
                  <label className="block text-sm font-normal pb-[6px] text-burn-black">
                    Gender*
                  </label>
                  <select
                    className={`rounded text-sm font-normal leading-5 p-[14px] text-gray bg-black/[1%] border border-black/[12%] w-full  lg:w-[128px] focus:ring-none focus:outline-none focus:ring-transparent focus:border-black/[12%]   ${touched?.title && Boolean(errors?.title)
                      ? "border-red-600"
                      : " border border-black/[12%]"
                      }`}
                    name="title"
                    id="title"
                    onChange={handleChange}
                    onBlur={handleBlur}
                  >
                    <option value="">Select Gender</option>
                    {representativeTitle.map((e) => (
                      <option key={e} value={e.toLowerCase()}>
                        {e}
                      </option>
                    ))}
                  </select>

                  <p className="mt-2 text-red-500 text-sm">
                    {touched?.title && Boolean(errors?.title)
                      ? errors.title
                      : ""}
                  </p>
                </div>
                <div className="relative mt-1  md:w-full lg:max-w-[279px] xl:max-w-full rounded-md sm:mt-0  ">
                  <label className="block text-sm font-normal pb-[6px] text-burn-black">
                    First Name*
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    minLength={2}
                    maxLength={35}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`rounded text-sm font-normal capitalize leading-5 p-[14px] text-gray bg-black/[1%] border border-black/[12%] w-full lg:w-[255px] xl:w-[383px]  focus:ring-none focus:outline-none focus:ring-transparent focus:border-black/[12%]   ${touched?.firstName && Boolean(errors?.firstName)
                      ? "border-red-600"
                      : "border border-black/[12%]"
                      }`}
                    placeholder="Enter Your First Name"
                  ></input>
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
              </div>
              <div className="relative mt-1 rounded-md sm:mt-0  lg:w-full">
                <label className="block text-sm font-normal pb-[6px] text-burn-black">
                  Last Name*
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  minLength={2}
                  maxLength={35}
                  className={`rounded text-sm font-normal leading-5 capitalize p-[14px] text-gray bg-black/[1%] border border-black/[12%] w-full md:w-[283px] lg:w-full focus:ring-none focus:outline-none focus:ring-transparent focus:border-black/[12%]   ${touched?.lastName && Boolean(errors?.lastName)
                    ? "border-red-600"
                    : " border border-black/[12%]"
                    }`}
                  placeholder="Enter Your Last Name"
                  onChange={handleChange}
                  onBlur={handleBlur}
                ></input>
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

            <div className="grid md:grid-cols-2 grid-cols-1 md:gap-8 gap-5 md:pb-8 pb-5">
              <div className="relative mt-1 rounded-md sm:mt-0  w-full">
                <label
                  htmlFor="countryId"
                  className="block text-sm font-normal pb-[6px] text-burn-black"
                >
                  Country*
                </label>
                <select
                  id="countryId"
                  name="countryId"
                  onChange={onChangeCountry}
                  className={`rounded text-sm font-normal leading-5 p-[14px] text-gray bg-black/[1%] border border-black/[12%] w-full focus:ring-none focus:outline-none focus:ring-transparent focus:border-black/[12%]   ${touched?.countryId && Boolean(errors?.countryId)
                    ? "border-red-600"
                    : " border border-black/[12%]"
                    }`}
                >
                  <option value={""}>Select country</option>
                  {country.data.map((d, i) => (
                    <option
                      data-countryid={d.id}
                      data-name={d.name}
                      value={d.id}
                      key={i}
                      data-phonecode={d.phoneCode}
                      data-countrycode={d.iso2}
                    >
                      {d.name}
                    </option>
                  ))}
                </select>
                <p className="mt-2 text-red-500 text-sm">
                  {touched?.countryId && Boolean(errors?.countryId)
                    ? errors.countryId
                    : ""}
                </p>
              </div>
              {/* <Location
                isVisitor={true}
                data={{
                  country: country,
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
                setPhoneCode={{
                  setFieldValue: setFieldValue,
                  setSelectedPhoneCode: setSelectedPhoneCode,
                  sortedFlags: sortedFlags,
                }}
              /> */}

              <div className="md:flex gap-6">
                <div className="relative mt-1 md:w-full xl:max-w-[279px] rounded-md sm:mt-0 ">
                  <label className="block text-sm font-normal pb-[6px] text-burn-black">
                    Country Code*
                  </label>
                  <div className="relative">
                    <button
                      type="button"
                      name="phoneCode"
                      className={`relative lg:w-32 w-full  lg:w-[128px] rounded text-sm font-normal leading-5 ${phoneCodeDropDown ? "p-0" : "p-[14px]"
                        } text-gray bg-black/[1%] 
                  border border-black/[12%] focus:ring-none focus:outline-none focus:ring-transparent focus:border-black/[12%] ${touched?.phoneCode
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
                            className={`block truncate ${selectedPhoneCode.dialCode !== "" ? "ml-3" : ""
                              }`}
                          >
                            {selectedPhoneCode.dialCode === ""
                              ? "Select Code"
                              : selectedPhoneCode.dialCode}
                          </span>
                        </span>
                      )}

                      {phoneCodeDropDown ? (
                        <span
                          className=" absolute inset-y-0 right-0 ml-5 flex items-center pr-2"
                          onClick={() => {
                            setPhoneCodeDropDown(!phoneCodeDropDown);
                            setSearchQuery("");
                          }}
                        >
                          &times;
                        </span>
                      ) : (
                        <span
                          className="pointer-events-none absolute inset-y-0 right-0 ml-5 flex items-center pr-2"
                          onClick={() =>
                            setPhoneCodeDropDown(!phoneCodeDropDown)
                          }
                        >
                          <svg
                            width="10"
                            height="6"
                            viewBox="0 0 10 6"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            onClick={() =>
                              setPhoneCodeDropDown(!phoneCodeDropDown)
                            }
                          >
                            <path
                              d="M0.292893 0.292893C0.683416 -0.097631 1.31658 -0.097631 1.7071 0.292893L4.99999 3.58579L8.29288 0.292893C8.6834 -0.0976311 9.31657 -0.0976311 9.70709 0.292893C10.0976 0.683417 10.0976 1.31658 9.70709 1.70711L5.7071 5.70711C5.31657 6.09763 4.68341 6.09763 4.29289 5.70711L0.292893 1.70711C-0.0976309 1.31658 -0.0976309 0.683417 0.292893 0.292893Z"
                              fill="#6B7B80"
                              fillRule="evenodd"
                              clipRule="evenodd"
                            ></path>
                          </svg>
                        </span>
                      )}
                    </button>

                    {phoneCodeDropDown && (
                      <>
                        <div className="absolute z-10 mt-1 max-h-56 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg  focus:outline-none sm:text-sm">
                          {sortedFlags.length > 0 ? (
                            sortedFlags.map((e) => (
                              <button
                                key={e.country}
                                onClick={() => {
                                  console.log(e, "kenya");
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
                            ))
                          ) : (
                            <button className="text-gray-900 w-full text-left p-2 cursor-pointer">
                              No Data Found
                            </button>
                          )}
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

                <div className="relative mt-1 md:w-full lg:max-w-[279px] xl:max-w-full rounded-md sm:mt-0">
                  <label className="block text-sm font-normal pb-[6px] text-burn-black">
                    Phone number*
                  </label>
                  <input
                    type="text"
                    id="phone"
                    value={values.phone.replace(/\D/g, "")}
                    name="phone"
                    minLength={9}
                    maxLength={12}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`rounded text-sm font-normal leading-5 appearance-none p-[14px] text-gray bg-black/[1%] border border-black/[12%] w-full lg:w-[255px] xl:w-[383px] focus:ring-none focus:outline-none focus:ring-transparent focus:border-black/[12%] ${touched?.phone && Boolean(errors?.phone)
                      ? "border-red-600"
                      : " border border-black/[12%]"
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
                    {touched?.phone && Boolean(errors?.phone)
                      ? errors.phone
                      : ""}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 grid-cols-1 md:gap-8 gap-5 md:pb-8 pb-5">
              <div className="relative mt-1 rounded-md sm:mt-0  lg:w-full">
                <label className="block text-sm font-normal pb-[6px] text-burn-black">
                  Email*
                </label>
                <input
                  type="text"
                  id="email"
                  name="email"
                  className={`rounded text-sm font-normal leading-5 p-[14px] text-gray bg-black/[1%] border border-black/[12%] w-full md:w-[283px] lg:w-full focus:ring-none focus:outline-none focus:ring-transparent focus:border-black/[12%]   ${emailError || (touched?.email && Boolean(errors?.email))
                    ? "border-red-600"
                    : " border border-black/[12%]"
                    }`}
                  placeholder="Enter Your Email Address"
                  onChange={handleChange}
                  onBlur={(e) => {
                    handleChange(e);
                    handleEmailValidate(e?.target?.value, e);
                    handleBlur(e);
                  }}
                ></input>
                {!emailError && touched?.email && Boolean(errors?.email) && (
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

                {emailError && (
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
                  {touched.email && Boolean(errors?.email)
                    ? errors.email
                    : emailError}
                </p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 grid-cols-1 md:gap-8 gap-5 md:pb-8 pb-5">
              <div className="relative mt-1 rounded-md sm:mt-0  w-full">
                <label className="block text-sm font-normal pb-[6px] text-burn-black">
                  Company
                </label>
                <input
                  type="text"
                  id="companyName"
                  name="companyName"
                  minLength={2}
                  // maxLength={35}
                  className={`rounded text-sm font-normal leading-5 p-[14px] capitalize text-gray bg-black/[1%] border border-black/[12%] w-full focus:ring-none focus:outline-none focus:ring-transparent focus:border-black/[12%]   ${touched?.companyName && Boolean(errors?.companyName)
                    ? "border-red-600"
                    : " border border-black/[12%]"
                    }`}
                  placeholder="Enter Your Company Name"
                  onChange={handleChange}
                  onBlur={handleBlur}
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
              <div className="relative mt-1 rounded-md sm:mt-0  w-full">
                <label className="block text-sm font-normal pb-[6px] text-burn-black">
                  Designation
                </label>
                <input
                  type="text"
                  id="designation"
                  name="designation"
                  minLength={2}
                  maxLength={35}
                  className={`rounded text-sm font-normal leading-5 p-[14px] capitalize text-gray bg-black/[1%] border border-black/[12%] w-full focus:ring-none focus:outline-none focus:ring-transparent focus:border-black/[12%]   ${touched?.designation && Boolean(errors?.designation)
                    ? "border-red-600"
                    : " border border-black/[12%]"
                    }`}
                  placeholder="Enter Your Designation in company"
                  onChange={handleChange}
                  onBlur={handleBlur}
                ></input>
                {touched?.designation && Boolean(errors?.designation) && (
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
                  {touched?.designation && Boolean(errors?.designation)
                    ? errors.designation
                    : ""}
                </p>
              </div>
            </div>

            {/* <div className="pb-8">
              <div className="flex items-center gap-6 w-full">
                <label className="flex flex-col lg:flex-row text-sm font-normal pb-[6px] text-burn-black">
                  Your Interests* {" "}
                  <span
                    style={{
                      fontStyle: "italic",
                      marginRight: "2px",
                      marginLeft: "2px",
                    }}
                  >
                    {" "}
                    ({" "}Select between 3 to 6{" "})
                  </span>{" "}

                  {touched?.companyCategoryIds &&
                    Boolean(errors?.companyCategoryIds) && (
                      <div className="pointer-events-none">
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
                </label>
              </div>
              <VisitorInterest
                isFormSubmitted={isFormSubmitted}
                behavious={{
                  categoryStat: handleChange,
                  otherInterestStat: handleChange,
                }}
                data={{
                  interestData: values,
                  otherInterestValue: values,
                }}
                onOtherInterestChange={handleChange}
                touched={touched?.companyCategoryIds}
                onBlur={handleBlur}
              />

              <p className="mt-2 text-red-500 text-sm">
                {touched?.companyCategoryIds && errors?.companyCategoryIds
                  ? errors?.companyCategoryIds
                  : ""}
              </p>
            </div> */}

            <div className="space-y-4">
              <div className={`flex gap-2 items-center`}>
                <input
                  type="checkbox"
                  name={"termsCondition"}
                  onChange={(e) => {
                    setIsTermsCondition(e.target.checked);
                  }}
                  checked={isTermsCondition}
                  className="w-6 h-6 bg-inherit focus:ring-0 focus:ring-offset-0 focus-within:ring-0 cursor-pointer bg-cover border-0 bg-checkbox checked:bg-check-filled checked:bg-inherit checked:bg-cover"
                />
                <p className="text-black text-sm font-normal leading-5">
                  *By submitting this form, you agree to Agri-Africa’s{" "}
                  <span
                    className="underline cursor-pointer"
                    onClick={() => {
                      const url = "https://agriexpo.africa/privacy-policy";
                      window.open(url, "_blank", "noopener,noreferrer");
                    }}
                  >
                    Privacy Policy,
                  </span>{" "}
                  <span
                    className="underline cursor-pointer"
                    onClick={() => {
                      const url = "https://agriexpo.africa/terms-condition";
                      window.open(url, "_blank", "noopener,noreferrer");
                    }}
                  >
                    Terms and Conditions
                  </span>
                  , and to receiving our emails, messages, and newsletters.
                </p>
              </div>

              {/* Commnenting the second chkeck bo as per client changes on 23-5-2-25 */}
              {/* <div className={`flex gap-2 items-center`}>
                <input
                  type="checkbox"
                  name={"isReceivedNewsLatter"}
                  onChange={(e) => {
                    setisReceivedNewsLatter(true);
                    setisReceivedNewsLatter(e.target.checked);
                  }}
                  value={isReceivedNewsLatter}
                  className="w-6 h-6 bg-inherit focus:ring-0 focus:ring-offset-0 focus-within:ring-0 cursor-pointer bg-cover border-0 bg-checkbox checked:bg-check-filled checked:bg-inherit checked:bg-cover"
                />
                <p className="text-black text-sm font-normal leading-5">
                  Would you like to recieve newsletters?
                </p>
              </div> */}
            </div>
            {
              isLoading ? (
                <button
                  disabled={true}
                  className={`bg-moss-50 hover:bg-moss-60 border border-moss-50 hover:border-moss-60 text-white py-2 px-4 mt-4 text-center rounded-sm flex justify-center items-center w-full`}
                >
                  <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-white"></div>
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`bg-moss-50 hover:bg-moss-60 border border-moss-50 hover:border-moss-60 text-white w-full py-2 px-4 mt-4 text-center rounded-sm`}
                >
                  Claim Your E-Ticket
                </button>
              )
            }
          </>
        )}

        <ToastContainer />
      </div>
    </form >
  );
};

export default memo(VisitorForm);
