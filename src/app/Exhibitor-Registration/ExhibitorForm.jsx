"use client";
import { Upload } from "@/assets/images";
import React, { useEffect, useRef, useState } from "react";
import { GreenButton } from "@/components/Buttons/Buttons";
import { FlagArray } from "@/components/Flags/Flags";
import {
  EmailValidate,
  ExhibitorRegistration,
  RouteSelect,
  companySize,
  getCountries,
  getInterest,
  representativeTitle,
  saveExhibitor,
} from "@/utils";
import Location from "@/components/Location/Location";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useFormik } from "formik";
import { array, number, object, string } from "yup";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

export default function ExhibitorForm() {
  const toastId = useRef(null);

  const notify = (message) => {
    toastId.current = toast(message, {
      type: toast.TYPE.DEFAULT,
      autoClose: 1000,
      position: "bottom-right",
    });
  };
  const updateNotify = (message, status) =>
    toast.update(toastId.current, {
      type: status ? toast.TYPE.SUCCESS : toast.TYPE.ERROR,
      autoClose: 1000,
      render: message,
    });
  const [searchQuery, setSearchQuery] = useState("");

  const [isLoading, setisLoading] = useState(false);
  const [selectedPhoneCode, setSelectedPhoneCode] = useState({
    flag: <span></span>,
    dialCode: "",
  });
  const [isTermsCondition, setIsTermsCondition] = useState(false);

  const [isReceivedNewsLatter, setisReceivedNewsLatter] = useState(false);
  const [emailError, setEmailError] = useState("");

  const [exhibitorsInformation, setExhibitorsInformation] = useState({
    title: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    countryId: "",
    provinceId: "",
    cityId: "",
    companyCategoryIds: "",
    companyName: "",
    companyWeb: "",
    companySize: "",
    companyDocument: "",
  });
  const [interest, setInterest] = useState({
    status: false,
    data: [],
    message: "processing ...",
  });
  async function fetchInterest() {
    let interestCategory = {
      status: false,
      data: [],
      message: "processing ...",
    };
    try {
      interestCategory = await getInterest();
    } catch (e) { }
    setInterest({
      ...interestCategory,
    });
  }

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
  const [responseArrived, setResponseArrived] = useState(false);
  const [responseMessage, setResponseMessage] = useState("");
  const [phoneCodeDropDown, setPhoneCodeDropDown] = useState(false);
  const [selectedFile, setSelectedFile] = useState("");
  const [file, setFile] = useState(""); // State to store the selected file name
  // State to store the selected file name

  const handleFileChange = (event) => {
    const fileInput = event.target; // Reference to the file input
    const file = fileInput.files[0]; // Get the first file

    if (file) {
      const allowedExtensions = ["pdf", "doc", "docx"]; // Allowed file types
      const maxFileSize = 8 * 1024 * 1024; // 8 MB in bytes
      const fileExtension = file.name.split(".").pop().toLowerCase(); // Get file extension

      // Check file type
      if (!allowedExtensions.includes(fileExtension)) {
        notify("Invalid file type. Only PDF, DOC, and DOCX are allowed.");
        fileInput.value = ""; // Clear the file input
        return; // Stop further execution
      }

      // Check file size
      if (file.size > maxFileSize) {
        notify("File size should not exceed 8 MB.");
        fileInput.value = ""; // Clear the file input
        return; // Stop further execution
      }

      // If validation passes
      setSelectedFile(file.name);
      setFile(file); // Update the selected file
    }
  };


  const filechange = (event) => { };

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
    } catch (e) { }

    setCountry({
      ...countriesData,
    });
  }

  function handle(e) {
    let { name, value } = e.target;

    if (e.target.type === "file") {
      value = e.target.files[0];
    }

    setExhibitorsInformation((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  }

  const onClickExhibitors = async () => {
    // console.log(values);
    const form = document.getElementById("form");

    const prepareExhibitorsData = {
      ...values,
      companyCategoryIds: JSON.stringify([values.companyCategoryIds]),
      countryId: exhibitorsInformation.countryId,
      provinceId: exhibitorsInformation.provinceId,
      cityId: exhibitorsInformation.cityId,
      isReceivedNewsLatter: isReceivedNewsLatter, // Ensure you have defined isReceivedNewsLatter
    };

    // Log the prepared data for debugging
    // console.log("prepareExhibitorsData:", exhibitorsInformation);

    // Create a FormData object and append data to it
    const formData = new FormData();

    formData.append("companyName", prepareExhibitorsData.companyName);
    formData.append("title", prepareExhibitorsData.title);
    formData.append("firstName", prepareExhibitorsData.firstName);
    formData.append("lastName", prepareExhibitorsData.lastName);
    formData.append(
      "companyCategoryIds",
      JSON.stringify([values.companyCategoryIds])
    );
    formData.append("companyDocument", file);
    formData.append("companySize", prepareExhibitorsData.companySize);
    formData.append("companyWeb", prepareExhibitorsData.companyWeb);
    formData.append("phone", prepareExhibitorsData.phone);
    formData.append("phoneCode", values.phoneCode);
    formData.append("email", prepareExhibitorsData.email);
    formData.append("countryId", values.countryId);
    formData.append("provinceId", values.provinceId);
    formData.append("cityId", values.cityId);
    formData.append("designation", values.designation);
    formData.append("isReceivedNewsLatter", isReceivedNewsLatter);
    setisLoading(true);
    notify("Processing Your request");
    try {
      const response = await saveExhibitor(formData);
      // console.log(response, "response");
      if (response.status) {
        setResponseArrived(true);
        scrollTo({ top: 100 });
        setResponseMessage(response?.message);
        toast.update(toastId.current, {
          type: toast.TYPE.DEFAULT,
          autoClose: 1,
          render: "Processing Your request",
        });
      } else {
        updateNotify(response.message, false);
      }
    } catch (e) {
      updateNotify("Something went wrong", false);
    }
    setisLoading(false);
  };

  useEffect(() => {
    fetchCountries();
    fetchInterest();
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

  const urlRegex =
    /((https?):\/\/)?(www.)?[a-z0-9]+(\.[a-z]{2,}){1,3}(#?\/?[a-zA-Z0-9#]+)*\/?(\?[a-zA-Z0-9-_]+=[a-zA-Z0-9-%]+&?)?$/;
  const alphabetRegex = /^[a-zA-Z ]+$/;

  const UserBasicSchema = object().shape({
    title: string().required("Please Choose Title").trim("Please Choose Title"),
    firstName: string()
      .trim("Please Enter First Name")
      .required("Please Enter First Name")
      .min(2, "First Name must have atleast 2 character")
      .max(30, "Too long"),
    lastName: string()
      .trim("Please Enter Lastname")
      .required("Please Enter Lastname")
      .matches(alphabetRegex, "Only alphabets are allowed in the last name"),
    email: string()
      .required("Please Enter Email")
      .trim("Please Enter Email")
      .email("Invalid Email Format."),
    phoneCode: string().required("Please Choose Country Code"),
    phone: string()
      .required("Please Enter Phone Number")
      .min(9, "Enter Valid Phone Number")
      .max(12, "Enter Valid Phone Number"),
    companyName: string().required("Please Enter Company Name"),
    // companySize: string()
    // .required("Please Choose Company Size")
    // .trim("Please Choose Company Size"),
    companyWeb: string()
      .matches(urlRegex, "Please Enter Valid Company Website"),
    // .required("Please Enter Company Website")
    // .trim("Please Enter Company Website"),
    // companyCategoryIds: string().required("Please Choose Company Category"),
    countryId: string().required("Please Choose Country"),
    // companyDocument: string()
    //   .required("Please Enter Company Document")
    //   .trim("Please Enter Company Document"),
    designation: string().required("Please Enter Designation"),
  });

  const router = useRouter();

  const {
    handleSubmit,
    handleBlur,
    values,
    handleChange,
    errors,
    touched,
    dirty,
    setErrors,
    setFieldError,
    setFieldValue,
    validateOnBlur,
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
      companyCategoryIds: "",
      companyName: "",
      companyWeb: "",
      companySize: "",
      companyDocument: "",
      isReceivedNewsLatter: isReceivedNewsLatter,
      designation: "",
    },

    onSubmit: async (values, { resetForm }) => {
      event?.preventDefault();
      console.log("emailError=======", emailError);
      console.log("emailError", emailError);
      if (isTermsCondition) {
        if (!emailError) {
          onClickExhibitors(values);
        }
      } else {
        notify("Processing Your request ..!");
        updateNotify("Agreeing terms & condition is mandatory", false);
        return;
      }
    },
  });

  console.log(file);

  const handleEmailValidate = async (value, e) => {
    console.log(value, "-------------");
    const response = await EmailValidate(value);
    console.log(response);
    if (!response.success) {
      // setErrors({ "email" : response.message})
      // setFieldError("email",msg)
      if (response.message !== "Not found") {
        setEmailError(response.message);
      }
    } else {
      setEmailError("");
    }
    // return;
  };
  console.log(errors);
  return (
    <form
      encType="multipart/form-data"
      id="form"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="bg-white md:px-[72px] px-5 md:py-16 py-12 relative z-40 md:-mt-44 -mt-32">
        {responseArrived ? (
          <div className="justify-center w-full">
            <p className="text-primary-blue text-xl font-bold capitalize">
              {responseMessage}
            </p>
            <div className="flex justify-center w-full">
              <button
                className={`bg-moss-50 hover:bg-moss-60 border my-4 p-2 font-bold border-moss-50 hover:border-moss-60 flex items-center gap-2 text-base text-center justify-center text-white`}
                onClick={() => router.push("/exhibit")}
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
            <h3 className="text-2xl font-extrabold tracking-[2.4px] uppercase text-primary-blue pb-4">
              Exhibitor Registration
            </h3>
            <p className="text-base font-normal text-[#5F6062] pb-8 max-w-2xl">
              Join the 4-day agribusiness fest! We are a community that
              leverages innovation, technology, and business connections to
              unlock wealth in agriculture
            </p>
            <p className="text-base font-bold leading-5 md:pb-8 pb-4">
              Company Details
            </p>
            <div className="grid md:grid-cols-2 grid-cols-1 md:gap-8 gap-5 md:pb-8 pb-5">
              <div className="relative mt-1 rounded-md sm:mt-0  w-full">
                <label className="block text-sm font-normal pb-[6px] text-burn-black">
                  Company Name*
                </label>

                <input
                  type="text"
                  name="companyName"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  id="companyName"
                  placeholder="Enter Your Company Name"
                  minLength={5}
                  maxLength={100}
                  className={`rounded text-sm font-normal leading-5 p-[14px] capitalize text-gray bg-black/[1%] border border-black/[12%] w-full focus:ring-none focus:outline-none focus:ring-transparent focus:border-black/[12%]   ${touched?.companyName && Boolean(errors?.companyName)
                    ? "border-red-600"
                    : " border border-black/[12%]"
                    }`}
                />
                {touched?.companyName && Boolean(errors?.companyName) && (
                  <div className="pointer-events-none absolute top-10  flex items-center right-3">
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
                  Company Website
                </label>

                <input
                  type="text"
                  name="companyWeb"
                  onBlur={handleBlur}
                  onChange={handleChange}
                  id="companyWeb"
                  placeholder="Enter Your Company Website"
                  maxLength={100}
                  className={`rounded text-sm font-normal leading-5 p-[14px] text-gray bg-black/[1%] border border-black/[12%] w-full focus:ring-none focus:outline-none focus:ring-transparent focus:border-black/[12%]   ${touched?.companyWeb && Boolean(errors?.companyWeb)
                    ? "border-red-600"
                    : " border border-black/[12%]"
                    }`}
                />
                {touched?.companyWeb && Boolean(errors?.companyWeb) && (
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
                  {touched?.companyWeb && Boolean(errors?.companyWeb)
                    ? errors.companyWeb
                    : ""}
                </p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 grid-cols-1 md:gap-8 gap-5 md:pb-8 pb-5">
              <div className="relative mt-1 rounded-md sm:mt-0  w-full">
                <label className="block text-sm font-normal pb-[6px] text-burn-black">
                  Company Size
                </label>
                <select
                  className={`rounded text-sm font-normal leading-5 p-[14px] text-gray bg-black/[1%] border border-black/[12%] w-full focus:ring-none focus:outline-none focus:ring-transparent focus:border-black/[12%]   ${touched?.companySize && Boolean(errors?.companySize)
                    ? "border-red-600"
                    : " border border-black/[12%]"
                    }`}
                  name="companySize"
                  id="companySize"
                  onChange={handleChange}
                  onBlur={handleBlur}
                >
                  <option value={""}>Select company size</option>
                  {companySize.map((e, i) => {
                    return <option key={i}>{e}</option>;
                  })}
                </select>

                <p className="mt-2 text-red-500 text-sm">
                  {touched?.companySize && Boolean(errors?.companySize)
                    ? errors.companySize
                    : ""}
                </p>
              </div>
              <div className="relative mt-1 rounded-md sm:mt-0  w-full">
                <label className="block text-sm font-normal pb-[6px] text-burn-black">
                  Company Category
                </label>
                <select
                  id="companyCategoryIds"
                  name="companyCategoryIds"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`rounded text-sm font-normal leading-5 p-[14px] text-gray bg-black/[1%] border border-black/[12%] w-full focus:ring-none focus:outline-none focus:ring-transparent focus:border-black/[12%]   ${touched?.companyCategoryIds &&
                    Boolean(errors?.companyCategoryIds)
                    ? "border-red-600"
                    : " border border-black/[12%]"
                    }`}
                >
                  <option value={""}>Select company category</option>
                  {interest.status &&
                    interest.data.map((i, k) => (
                      <option key={k} value={[i.id]}>
                        {i.categoryName ?? ""}
                      </option>
                    ))}
                </select>
                <p className="mt-2 text-red-500 text-sm">
                  {touched?.companyCategoryIds &&
                    Boolean(errors?.companyCategoryIds)
                    ? errors?.companyCategoryIds
                    : ""}
                </p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-normal pb-[6px] text-burn-black">
                Company Brochure/Profile
              </label>
              <div
                className={`border border-black/[12%] bg-gray/[10%] relative md:p-6 p-4 h-48  md:h-40 flex flex-col items-center w-full   justify-center `}
              >
                <img src={Upload} alt="file-upload" className="m-auto" />
                <label
                  className=" text-sm font-normal break-words text-gray absolute text-center mx-auto italic whitespace-break-spaces md:w-full  max-w-md"
                  htmlFor="companyDocument"
                >
                  {selectedFile
                    ? `Selected file : ${selectedFile}`
                    : "Upload Your Company Brochure - One file in .pdf, .doc or .docx, up to 8 MB"}
                </label>
                <input
                  id="companyDocument"
                  name="companyDocument"
                  onChange={(event) => {
                    handleFileChange(event); // Call the file change handler
                    // filechange(event); // Handle other changes
                  }}
                  onBlur={handleBlur}
                  type="file"
                  className="text-[#f2f2f2] text-opacity-0  w-full z-50 "
                ></input>
                {/* {selectedFile && (
                  <p className="mt-2 text-gray-500 text-sm break-words max-w-sm">
                    Selected file: {selectedFile}
                  </p>
                )} */}
                {touched?.companyDocument &&
                  Boolean(errors?.companyDocument) &&
                  event?.sourceCapabilities !== null &&
                  !event?.target?.files?.length && (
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
                <p className="mt-20 text-red-500 text-sm">
                  {touched?.companyDocument && Boolean(errors?.companyDocument)
                    ? errors.companyDocument
                    : ""}
                </p>
              </div>
            </div>
            <p className="text-base font-bold leading-5 md:pb-8 pb-4 md:pt-16 pt-7">
              Representative Details
            </p>
            <div className="grid md:grid-cols-2 grid-cols-1 md:gap-8 gap-5 md:pb-8 pb-5">
              <div className="md:flex gap-8">
                <div>
                  <label
                    htmlFor="title"
                    className="block text-sm font-normal pb-[6px] text-burn-black"
                  >
                    Title*
                  </label>
                  <select
                    className={`rounded text-sm font-normal leading-5 p-[14px] text-gray bg-black/[1%] border border-black/[12%] w-full focus:ring-none focus:outline-none focus:ring-transparent
                 focus:border-black/[12%]   ${touched?.title && Boolean(errors?.title)
                        ? "border-red-600"
                        : " border border-black/[12%]"
                      }`}
                    name="title"
                    id="title"
                    onChange={handleChange}
                    onBlur={handleBlur}
                  >
                    <option value="">Select title</option>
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
                <div className="relative md:mt-1 mt-5 rounded-md sm:mt-0 w-full">
                  <label className="block text-sm font-normal pb-[6px] text-burn-black">
                    First Name*
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    onChange={handleChange}
                    minLength={2}
                    maxLength={100}
                    onBlur={handleBlur}
                    className={`rounded text-sm font-normal leading-5 p-[14px] text-gray bg-black/[1%] border border-black/[12%] w-full focus:ring-none focus:outline-none focus:ring-transparent focus:border-black/[12%]   ${touched?.firstName && Boolean(errors?.firstName)
                      ? "border-red-600"
                      : " border border-black/[12%]"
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
              <div className="relative mt-1 rounded-md sm:mt-0  w-full">
                <label className="block text-sm font-normal pb-[6px] text-burn-black">
                  Last Name*
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  onChange={handleChange}
                  minLength={2}
                  maxLength={100}
                  onBlur={handleBlur}
                  className={`rounded text-sm font-normal leading-5 p-[14px] text-gray bg-black/[1%] border border-black/[12%] w-full focus:ring-none focus:outline-none focus:ring-transparent focus:border-black/[12%]   ${touched?.lastName && Boolean(errors?.lastName)
                    ? "border-red-600"
                    : " border border-black/[12%]"
                    }`}
                  placeholder="Enter Your Last Name"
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
              <div className="md:flex gap-8">
                <div className="relative md:mt-1 md:mb-0 mb-5 rounded-md sm:mt-0">
                  <label className="block text-sm font-normal pb-[6px] text-burn-black">
                    Country Code*
                  </label>
                  <div className="relative">
                    <button
                      type="button"
                      name="phoneCode"
                      className={`relative w-32 rounded text-sm font-normal leading-5 ${phoneCodeDropDown ? "p-0" : "p-[14px]"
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
                      {/* {values.phoneCode  && (
                            <div
                            className="pointer-events-none absolute inset-y-0 right-0 ml-5 flex items-center pr-6"
                              onClick={() =>
                                (setFieldValue("phoneCode", ""),
                                setPhoneCodeDropDown(!phoneCodeDropDown))
                              
                              }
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
                            </div>
                          )} */}
                    </button>

                    {phoneCodeDropDown && (
                      <>
                        <div className="absolute z-10 mt-1 max-h-56 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg  focus:outline-none sm:text-sm">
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
                <div className="relative md:mt-1 rounded-md sm:mt-0  w-full">
                  <label className="block text-sm font-normal pb-[6px] text-burn-black">
                    Phone number*
                  </label>
                  <input
                    type="text"
                    id="phone"
                    name="phone"
                    value={values.phone.replace(/\D/g, "")}
                    minLength={9}
                    maxLength={12}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`rounded text-sm font-normal leading-5 appearance-none p-[14px] text-gray bg-black/[1%] border border-black/[12%] w-full focus:ring-none focus:outline-none focus:ring-transparent focus:border-black/[12%]   ${touched?.phone && Boolean(errors?.phone)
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

              <div className="relative mt-1 rounded-md sm:mt-0 w-full">
                <label className="block text-sm font-normal pb-[6px] text-burn-black">
                  Email*
                </label>
                <input
                  type="text"
                  id="email"
                  name="email"
                  onChange={(e) => {
                    // handleChange(e);
                  }}
                  onBlur={(e) => {
                    handleChange(e);
                    handleEmailValidate(e?.target?.value, e);
                    handleBlur(e);
                  }}
                  // onTouchEnd={(e)=>{handleEmailValidate(e?.target?.value)}}
                  className={`rounded text-sm font-normal leading-5 p-[14px] text-gray bg-black/[1%] border border-black/[12%] w-full focus:ring-none focus:outline-none focus:ring-transparent focus:border-black/[12%]   ${emailError || (touched?.email && Boolean(errors?.email))
                    ? "border-red-600"
                    : " border border-black/[12%]"
                    }`}
                  placeholder="Enter Your Email Address"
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

            <div className="grid md:grid-cols-2 grid-cols-1 md:gap-x-8 gap-x-5 pb-2">
              <div className="relative mb-9 rounded-md sm:mt-0">
                <label className="block text-sm font-normal pb-[6px] text-burn-black">
                  Designation*
                </label>
                <input
                  type="text"
                  id="designation"
                  name="designation"
                  className={`rounded text-sm font-normal leading-5  p-[14px] capitalize text-gray bg-black/[1%] border border-black/[12%] w-full focus:ring-none focus:outline-none focus:ring-transparent focus:border-black/[12%]   ${touched?.designation && Boolean(errors?.designation)
                    ? "border-red-600"
                    : " border border-black/[12%]"
                    }`}
                  placeholder="Enter Your Designation in company"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  minLength={2}
                  maxLength={100}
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
              {/* {touched.countryId && Boolean(errors?.countryId) && ( <div className="rounded text-sm font-normal relative  leading-5 p-[23px] -z-10 -translate-y-12 text-gray bg-black/[1%] border border-red-600 w-full focus:ring-none focus:outline-none focus:ring-transparent focus:border-black/[12%]"></div>)}
          {touched?.countryId && Boolean(errors?.countryId) && (
              <div className="pointer-events-none absolute -translate-y-12 flex items-center right-3 ">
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
              {touched?.countryId && Boolean(errors?.countryId) ? errors.countryId : ""}
            </p> */}
            </div>
            <div className="space-y-4">
              <div className={`flex gap-2 items-center`}>
                <input
                  type="checkbox"
                  name={"termsCondition"}
                  onChange={(e) => {
                    setIsTermsCondition(e.target.checked);
                  }}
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
                  </span>
                  {" "}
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
                {/* <p className="text-black text-sm font-normal leading-5">
                  *By submitting this form you agree to Agri Africa{"'"}s{" "}
                  <span
                    className="underline cursor-pointer"
                    onClick={() => {
                      const url = "https://agriexpo.africa/terms-condition";
                      window.open(url, "_blank", "noopener,noreferrer");
                    }}
                  >
                    terms and conditions
                  </span>
                </p> */}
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
              isLoading ?
                <button
                  disabled={true}
                  className={`bg-moss-50 hover:bg-moss-60 border border-moss-50 hover:border-moss-60 text-white py-2 px-4 mt-4 text-center rounded-sm flex justify-center items-center w-full`}
                >
                  <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-white"></div>
                </button>
                :
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`bg-moss-50 hover:bg-moss-60 border border-moss-50 hover:border-moss-60 text-white w-full py-2 px-4 mt-4 text-center rounded-sm`}
                >
                  SUBMIT
                </button>
            }

          </>
        )}
        <ToastContainer />
      </div>
      <p className="text-white text-sm font-normal leading-5 pt-4 md:pb-8 pb-12">
        {/* *By submitting this form you agree to Agri Africa{"'"}s{" "}
                <span className="underline">terms and conditions</span> */}
      </p>
    </form>
  );
}
