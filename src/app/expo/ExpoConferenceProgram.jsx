"use client";
import { Tabs } from "flowbite-react";
import { useEffect, useState } from "react";
import { conferencePrograme, formatDate, formatTime } from "@/utils";
import moment from "moment";

export default function ExpoConferenceProgram() {
  const [data, setData] = useState([]);

  async function fetchConferencePrograme() {
    try {
      const response = await conferencePrograme();
      if (response.status) {
        setData(response.data);
      }
    } catch (e) {}
  }
  useEffect(() => {
    fetchConferencePrograme();
  }, []);

  const customTabTheme = {
    base: "md:grid grid-cols-[200px,_auto] xl:grid-cols-[280px,_auto]",
    tablist: {
      base: "flex md:flex-col flex-wrap gap-2.5  mb-1.5",
      tabitem: {
        base: "text-sm md:text-base px-[22px] py-2.5 xl:px-8 font-bold text-start whitespace-nowrap md:whitespace-normal",
        styles: {
          default: {
            base: "border-0 lg:hover:bg-jade-50 lg:hover:text-white duration-200 ease-in",
            active: {
              on: "text-primary-orange md:mr-0 bg-white",
              off: "text-jade-50 bg-black-06 md:mr-4",
            },
          },
        },
      },
    },
    tabpanel: "",
  };
  return (
    <div className="pb-8">
      {/* <div className="text-jade-50 row-start-4 md:row-start-6 row-end-5 md:row-end-7"> */}
      <h2 className="text-jade-50 text-size-21 md:text-size-32 font-extrabold pt-10 pb-5">
        Program
      </h2>
      {/* <p>
        Here is our programes, Take Your place at Africa’s leading gathering of
        key players in government, agricultural technology & practices, as well
        as producers of all scales across numerous agricultural value chains.
      </p> */}
      <Tabs.Group
        aria-label="Default tabs"
        style="default"
        theme={customTabTheme}
        className="flex-nowrap border-0 overflow-x-auto scrollbar mt-5"
      >
        {data.map((tabItem, index) => (
          <Tabs.Item
            key={tabItem.id}
            // title={`${formatDate(tabItem.date) + " / " + tabItem.day}`}
            title={tabItem.day}
            active={index === 0}
          >
            <div>
              {tabItem?.ExpoAgendaDescription.map((el, index) => (
                <article
                  key={index}
                  className="bg-white px-5  md:p-2 lg:px-11 md:pb-4"
                >
                  <div className="mt-4">
                    <h4 className="text-lg mt-5 ">
                      <strong> Start Time : </strong> {moment.utc(el.startTime).format("hh:mm A")}{" "}
                      | <strong>End Time : </strong>
                      {moment.utc(el.endTime).format("hh:mm A")}
                    </h4>
                  </div>
                  <div className="text-jade-50 font-extrabold">
                    <h2 className="text-2xl "></h2>
                    <h3 className="text-lg mt-5 ">{el.subject}</h3>
                  </div>
                  <div className="mt-4">
                    <p
                      className="data-description "
                      dangerouslySetInnerHTML={{
                        __html: el.description,
                      }}
                    ></p>

                    <div className=""></div>
                  </div>
                </article>
              ))}
            </div>
          </Tabs.Item>
        ))}
      </Tabs.Group>
    </div>
  );
}
