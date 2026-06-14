"use client";

import { getFAQS } from "@/utils";
import { Accordion } from "flowbite-react";
import { useEffect, useState } from "react";

export default function ExpoAccordian() {
  const [faqs, setFAQs] = useState({
    status: false,
    data: [],
    message: "processing.. !",
  });

  const [accordianState, setAccordianState] = useState({
    key: -1,
    accordianStatus: false,

  })
  const AccordionCustomTheme = {
    base: "rounded-none border-none",
    flush: {
      off: "rounded-lg border",
      on: "border-b",
    },
  };

  async function fetchFAQs() {
    try {
      const response = await getFAQS();
      setFAQs({
        ...response,
      });
      // console.log(faqs)
    } catch (e) { }
  }

  function onClickCapture(index) {
    setAccordianState({
      accordianStatus: !accordianState.accordianStatus,
      key: !!accordianState.accordianStatus ? -1 : index
    })
  }

  useEffect(() => {
    fetchFAQs();
  }, []);
  console.log(accordianState)
  return (
    <Accordion theme={AccordionCustomTheme} collapseAll>
      {faqs.status ? (
        faqs.data.map((items, index) => (
          <Accordion.Panel key={items.id} className="rounded-none">
            <Accordion.Title
              className={`bg-black-03 focus:ring-0 first:rounded-t-none font-extrabold text-black py-7 px-10 accordian-modifier ${index != 0 ? "mt-3.5" : ""
                }`}
              onClickCapture={() => {
                onClickCapture(index)
              }}
            >
              <p className="flex justify-between items-center">
                {items.title}
                {
                  accordianState.key === index && accordianState.accordianStatus ? (
                    <span className="accordion-btn-minus"></span>
                  ) : (
                    <span className="accordion-btn-plus"></span>
                  )
                }
              </p>
            </Accordion.Title>
            <Accordion.Content
              className={`bg-black-03 pt-0 pb-7 px-10 text-sm md:text-base`}
            >
              <div>{items.description}</div>
            </Accordion.Content>
          </Accordion.Panel>
        ))
      ) : (
        <></>
      )}
    </Accordion>
  );
}
