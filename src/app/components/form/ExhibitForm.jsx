"use client";
import { GreenButton } from "@/components/Buttons/Buttons";
import { createSubscriberUsers, downloadableTag } from "@/utils";
import { useEffect, useRef, useState } from "react";
import { ToastContainer, toast, useToast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FlagArray } from "@/components/Flags/Flags";
import { usePathname } from "next/navigation";
import { array, object, string } from "yup";
import { useFormik } from "formik";

const ExhibitForm = () => {
  const toastId = useRef(null);
  const pathname = usePathname();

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
    name: "",
    email: "",
    phone: "",
    phoneCode: "",
  });
  const [errorExhibitData, setErrorExhibitData] = useState({
    name: "",
    email: "",
    phone: "",
    phoneCode: "",
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [phoneCodeDropDown, setPhoneCodeDropDown] = useState(false);
  const [selectedPhoneCode, setSelectedPhoneCode] = useState({
    flag: <span></span>,
    dialCode: "",
  });
  const [searchQuery, setSearchQuery] = useState("");

  function handleStateChange(e) {
    let { name, value } = e.target;
    setErrorExhibitData((prevState) => ({
      ...prevState,
      [name]: "",
    }));
    if (e.target.type === "file") {
      value = e.target.files[0];
    }

    setExhibitData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  }
  let type
  type = pathname === "/exhibit" ? "BROCHURE" : "SUBSCRIBER";
  type = pathname === "/visit" ? "OVERVIEWREPORT" : "SUBSCRIBER";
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

  async function onClickSubmitDownload(values) {
    console.log(values)
    setIsProcessing(false);

    const postData = {...values , type}

    try {
      const res = await createSubscriberUsers(postData);
      // downloadableTag("/Agri_Magazine.pdf", "Agri_Magazine");
      setSelectedPhoneCode({
        flag: <span></span>,
        dialCode: "",
      });
      if (res) {
        //updateNotify(res.message, true);
        notify(res.message);
      }

    } catch (e) {
      // updateNotify("something went wrong", false);
    }
    setIsProcessing(false);
    
  }
  useEffect(() => { }, [errorExhibitData]);

  const UserBasicSchema = object().shape({
    name: string()
      .trim("")
      .required("Please Enter Your Name")
      .min(2, "Name must have atleast 2 character")
      .max(35, "Name must have atleast 35 character")
      .matches(
        /^[A-Za-z ]+$/,
        "Name should only contain alphabetic characters"
      ),
    email: string()
      .required("Please Enter Email")
      .trim("Please Enter Email")
      .email("Invalid Email Format."),

    phoneCode: string().required("Please enter Code"),
    phone: string()
    .required("Please Enter Phone Number")
    .min(9, "Enter Valid Phone Number")
    .max(12, "Enter Valid Phone Number"),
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
      name: "",
      email: "",
      phoneCode: "",
      phone: "",
    },

    onSubmit: async (values, { resetForm }) => {
      event?.preventDefault();
      console.log("=======", values);
      onClickSubmitDownload(values);
      resetForm();
    },
  });

  return (
    <>
      <form
        className="text-white/80"
        id="subscribe_use"
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="flex flex-col  gap-y-3 gap-6 w-full text-sm">
          <div className="w-full  grid grid-cols-3  gap-8 justify-between mt-4 md:mt-0">
              <div className="  rounded-md sm:mt-0 w-full ">
              <label className="block text-sm font-normal pb-[6px]">
                  Country Code*
                </label>
                <div className="relative">
                  <button
                    type="button"
                    name="phoneCode"
                    className={`relative w-full rounded text-sm font-normal leading-5  ${phoneCodeDropDown ? "p-0" : "p-[14px]"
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
                          className={`block truncate text-white ${selectedPhoneCode.dialCode !== "" ? "ml-3" : ""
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
                          setPhoneCodeDropDown(!phoneCodeDropDown)
                          setSearchQuery("")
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
                    <div className="absolute z-10 mt-1 max-h-56 w-full overflow-auto rounded-md bg-white py-1 text-black text-base shadow-lg  focus:outline-none sm:text-sm">
                      {/* {sortedFlags.length > 0 &&  <div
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
                      </div> } */}
                     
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
              <div className=" rounded-md sm:mt-0 w-full">
                <label className="block text-sm font-normal pb-[6px] ">
                  Phone Number
                </label>
                <input
                  type="text"
                  id="phone"
                  name="phone"
                  minLength={9}
                  maxLength={12}
                  value={values.phone.replace(/\D/g, '')}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`rounded text-sm font-normal placeholder:text-white leading-5 appearance-none p-[14px] bg-black/[1%] border border-black/[12%] w-full focus:ring-none focus:outline-none focus:ring-transparent focus:border-black/[12%]   ${
                    touched?.phone && Boolean(errors?.phone)
                      ? "border-red-600 border"
                      : " border border-black/[12%]"
                  }`}
                  placeholder="Enter Your Phone Number"
                />
                <p className="mt-2 text-red-500 text-sm">
                  {touched?.phone && Boolean(errors?.phone) ? errors.phone : ""}
                </p>
              </div>
            <div className="w-full">
              <label htmlFor="email_id" className="block my-1">
                Email
              </label>
              <input
                id="email_id"
                onChange={handleChange}
                name="email"
                type="text"
                value={values.email}
                onBlur={handleBlur}
                placeholder="Enter Your Email Address"
                className={`rounded text-sm font-normal leading-5 placeholder:text-white appearance-none p-[14px]  bg-black/[1%] border border-black/[12%] w-full focus:ring-none focus:outline-none focus:ring-transparent focus:border-black/[12%]   ${touched?.email && Boolean(errors?.email)
                  ? "border-red-600"
                  : " border border-black/[12%]"
                  }`}
              />
              
            <p className="mt-2 text-red-500 text-sm">
              {touched?.email && Boolean(errors?.email) ? errors.email : ""}
            </p>
            </div>
          </div>
          <div className="w-full">
            <label htmlFor="name_id" className="block mb-1.5 ">
              Your Name
            </label>
            <input
              id="name"
              type="text"
              onChange={handleChange}
              name="name"
              maxLength={100}
              value={values.name}
              onBlur={handleBlur}
              placeholder="Enter Your  Name"
              className={`rounded text-sm font-normal leading-5 capitalize placeholder:text-white appearance-none p-[14px]  bg-black/[1%] border border-black/[12%] w-full focus:ring-none focus:outline-none focus:ring-transparent focus:border-black/[12%]   ${touched?.name && Boolean(errors?.name)
                ? "border-red-600"
                : " border border-black/[12%]"
                }`}
            />
            <p className="mt-2 text-red-500 text-sm">
              {touched?.name && Boolean(errors?.name) ? errors.name : ""}
            </p>
          </div>
        </div>
        <p className="text-[11px] mt-3">
          By submitting, you agree to receive email communications from Agri
          Africa, including upcoming promotions and discounted tickets, news,
          and access to exclusive invite-only events.
        </p>
        <div className="mt-3">
          <GreenButton
            disabled={isProcessing}
            onClick={onClickSubmitDownload}
            type="submit"
            className="py-2 px-3.5 w-full md:w-fit text-sm"
          >
            Submit & Download
          </GreenButton>
          {/* <ToastContainer /> */}
        </div>
      </form>
    </>
  );
};

export default ExhibitForm;
