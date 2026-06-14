"use client";

import { useFormik } from "formik";
import React, { useRef, useState } from "react";
import { array, object, string } from "yup";
import { FlagArray } from "@/components/Flags/Flags";
import { contactUs } from "@/utils";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function ContactUsForm() {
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

  const [selectedPhoneCode, setSelectedPhoneCode] = useState({
    flag: <span></span>,
    dialCode: "",
  });
  const [phoneCodeDropDown, setPhoneCodeDropDown] = useState(false);
  const [isLoading, setisLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFlagArray = FlagArray.filter((e) => {
    const lowerCaseQuery = searchQuery.toLowerCase();
    return (
      e.country.toLowerCase().includes(lowerCaseQuery) ||
      e.dialCode.includes(searchQuery)
    );
  });

  const ContactSchema = object().shape({
    firstName: string()
      .trim("Please Enter First Name")
      .required("Please Enter First Name"),
    lastName: string()
      .trim("Please Enter Last Name")
      .required("Please Enter Last Name"),
    email: string()
      .required("Please Enter Email")
      .trim()
      .email("Invalid Email Format. Please try again."),

    phoneCode: string().required("Please Choose Country Code"),
    phone: string()
    .required("Please Enter Phone Number")
    .min(9, "Enter Valid Phone Number")
    .max(12, "Enter Valid Phone Number"),
    message: string().required("Kindly Enter Your Message"),
    subject: string().required("Kindly Enter Your Subject"),
  });

  async function onSubmitMessage(values) {
    // console.log(values);
    try {
      notify("Processing .. !");
      setisLoading(true);
      const registerVisitor = await contactUs(values);
      // console.log(registerVisitor);
      updateNotify("Successfully Sended , We will get back to you soon", true);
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

  const [message, setMessage] = useState("");
  const [subject, setSubject] = useState("");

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
      subject: "",
      message: "",
      subject: "",
    },

    onSubmit: async (values, { resetForm }) => {
      event?.preventDefault();
      // console.log("=======", values);
      onSubmitMessage(values);
      resetForm();
      setMessage("");
      setSubject("");
    },
  });

  return (
    <div className="py-12">
      {/* <div className="bg-white md:px-[72px] px-5 md:py-16 py-12 relative z-10 md:-mt-44 -mt-20"> */}
      <div className="bg-white md:px-[72px] px-5 md:py-16 py-12 relative z-20 md:-mt-44 -mt-20">
        <h3 className="text-2xl font-extrabold tracking-[2.4px] uppercase text-primary-blue pb-4">
          Contact Us
        </h3>
        <p className="text-base font-normal text-[#5F6062] pb-8 max-w-2xl">
          Join the 4-day agribusiness fest! We are a community that leverages
          innovation, technology, and business connections to unlock wealth in
          agriculture
        </p>
        <p className="text-base font-bold leading-5 md:pb-8 pb-4">
          Want to Contact us?
        </p>
        <form className="space-y-5" id="form" onSubmit={handleSubmit} noValidate>
          <div className="lg:flex gap-8">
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
                maxLength={100}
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
                maxLength={100}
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
            <div className="lg:flex gap-8">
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
                        className="w-full  text-sm border-0 drop-shadow-sm p-[14px] appearance-none focus:ring-none focus:outline-none focus:ring-transparent text-black"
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
                        onClick={() => setPhoneCodeDropDown(!phoneCodeDropDown)}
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
                        {filteredFlagArray.map((e) => (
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
                  Phone number*
                </label>
                <input
                  type="text"
                  pattern="^[0-9\-\+\s\(\)]*$"
                  id="phone"
                  name="phone"
                  minLength="9"
                  maxLength="12"
                  value={values.phone.replace(/\D/g, '')}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`rounded text-sm font-normal appearance-none leading-5 p-[14px] text-gray bg-black/[1%] border border-black/[12%] w-full focus:ring-none focus:outline-none focus:ring-transparent focus:border-black/[12%]   ${
                    touched?.phone && Boolean(errors?.phone)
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
          <div className="relative mt-1 rounded-md sm:mt-0  w-full">
            <label className="block text-sm font-normal pb-[6px] text-burn-black">
              Subject*
            </label>
            <input
              type="text"
              name="subject"
              onBlur={handleBlur}
              onChange={(e) => {
                handleChange(e);
                const text = e.target.value;
                setSubject(text);
              }}
              id="subject"
              placeholder="Enter Your Subject"
              minLength={2}
              maxLength={35}
              className={`rounded text-sm font-normal leading-5 p-[14px] text-gray bg-black/[1%] border border-black/[12%] w-full focus:ring-none focus:outline-none focus:ring-transparent focus:border-black/[12%]   ${
                touched?.subject && Boolean(errors?.subject)
                  ? "border-red-600"
                  : " border border-black/[12%]"
              }`}
            />
            {touched?.subject && Boolean(errors?.subject) && (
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
            <div className="flex justify-between">
              <p className="mt-2 text-red-500 text-sm">
                {touched?.subject && Boolean(errors?.subject)
                  ? errors.subject
                  : ""}
              </p>
              <div className="text-right mt-2 text-sm text-gray-500">
                {subject.length}/{100}
              </div>
            </div>
          </div>
          <div className="relative mt-1 rounded-md sm:mt-0  w-full">
            <label className="block text-sm font-normal pb-[6px] text-burn-black">
              Your Message*
            </label>
            <textarea
              name="message"
              onBlur={handleBlur}
              onChange={(e) => {
                handleChange(e);
                const text = e.target.value;
                setMessage(text);
              }}
              id="message"
              placeholder="Enter Your Message"
              minLength={2}
              maxLength={400}
              rows={8}
              className={`rounded text-sm font-normal leading-5 text-gray bg-black/[1%] border border-black/[12%] w-full focus:ring-none focus:outline-none focus:ring-transparent focus:border-black/[12%] ${
                touched?.message && Boolean(errors?.message)
                  ? "border-red-600"
                  : " border border-black/[12%]"
              }`}
            />

            {touched?.message && Boolean(errors?.message) && (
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
            <div className="flex justify-between">
              <p className="mt-2 text-red-500 text-sm">
                {touched?.message && Boolean(errors?.message)
                  ? errors.message
                  : ""}
              </p>
              <div className="text-right mt-2 text-sm text-gray-500">
                {message.length}/{400}
              </div>
            </div>
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className={`bg-moss-50 hover:bg-moss-60 border border-moss-50 hover:border-moss-60 text-white w-full py-2 px-4 text-center rounded-sm`}
          >
            submit
          </button>
        </form>
      </div>
    </div>
  );
}
