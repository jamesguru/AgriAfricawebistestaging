import React from "react";

const VisitorPopup = ({ onClose }) => {
  return (
    <>
      <div className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-70 flex justify-center items-center z-50 ">
        <div className="m-10 lg:my-20 lg:h-[600px] h-[500px]  bg-white lg:w-[500px] rounded-xl shadow-xl">
          <span
            className="text-black text-4xl w-full right-3 rounded-full px-2 z-50 mb-2 cursor-pointer"
            onClick={onClose}
          >
            &times;
          </span>
          <h2 className="flex w-full justify-center items-center font-bold">
            Important Notice!
          </h2>
          <hr className="h-px my-3 bg-gray border-0 dark:bg-gray "></hr>
          <div className="p-6 space-y-6 overflow-y h-[400px] lg:h-[500px]">
            <p className="text-base leading-relaxed ">
              Rescheduling of the 2025 Agri Africa Expo and Conference
            </p>
            <p className="text-base leading-relaxed ">
              Due to unavoidable circumstances, Agri-Africa Exhibition Limited
              has decided to reschedule the 2025 Agri Africa Expo and Conference
              that was planned for 14 – 17 May 2025 at the KICC, Nairobi, to a
              later date; details of which shall be provided soon.
            </p>
            <p className="text-base leading-relaxed ">
              We apologize for the inconvenience that this may have caused the
              concerned stakeholders and we commit to keeping you updated on any
              new developments as a result of this.
            </p>
            <p className="text-base leading-relaxed ">
              For any inquiries or clarifications thereof, please do not
              hesitate to contact Agra-Africa through expo@agriexpo.africa or
              call <b> Tito Mutai at +254 710883625.</b>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
export default VisitorPopup;
