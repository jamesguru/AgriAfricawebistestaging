"use client";

import { useEffect, useState } from "react";
import { getPageContent } from "../../../../utils/";
export default function TablistOverview(props) {
  const [visitOverview, setVisitOverview] = useState({
    status: false,
    message: "processing ...!",
    data: [],
  });

  const [expandedItems, setExpandedItems] = useState([]);
  const handleShow = (index) => {
    const updatedExpandedItems = [...expandedItems];
    updatedExpandedItems[index] = !updatedExpandedItems[index];
    setExpandedItems(updatedExpandedItems);
  };

  async function getVisitData() {
    try {
      const response = await getPageContent("VISIT");
      setVisitOverview({
        ...response,
      });
    } catch (e) {
      setVisitOverview({
        status: false,
        message: "something went wrong",
        data: [],
      });
    }
  }

  useEffect(() => {
    getVisitData();
  }, []);

  return (
    <>
      {visitOverview.status && visitOverview.data.length > 0 ? (
        <ul className="[&>*]:mt-3 text-black">
          {visitOverview.data.map((e, i) => (
            <li
              key={i}
              className="px-8 py-3 bg-black-03 flex flex-col items-start justify-start"
            >
              <span className="font-bold">{e.title}</span>
              <div className="flex flex-col">
                <p>
                  {expandedItems[i]
                    ? e.description
                    : e.description.slice(0, 200)}
                </p>
                {e.description.length >= 200 ? (
                  <button
                    onClick={() => handleShow(i)}
                    className="text-green-700 w-fit"
                  >
                    {" "}
                    {expandedItems[i] ? "Read less" : "Read more"}
                  </button>
                ) : (
                  ""
                )}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="[&>*]:mt-3 text-black">
          <li className="px-8 py-3 bg-black-03">
            <span className="font-bold">Plenary sessions & seminars</span> on
            Innovations and Market Access by leading figures in government and
            the private sector.
          </li>
          <li className="px-8 py-3 bg-black-03">
            <span className="font-bold"> B2B Networking </span>
            Come engage one-on-one with exhibitors and visitors in Your area of
            interest.
          </li>
          <li className="px-8 py-3 bg-black-03">
            <span className="font-bold">Sectioned Exhibition </span>
            Space Exhibitors zoned according to specialty, making it easy for
            you to navigate.
          </li>
          <li className="px-8 py-3 bg-black-03">
            <span className="font-bold">Digital Networking </span>
            Make it easy to get and save contacts… forget the challenge of
            keeping business cards
          </li>
        </ul>
      )}
    </>
  );
}
