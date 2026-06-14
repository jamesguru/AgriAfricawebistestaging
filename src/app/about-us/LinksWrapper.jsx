"use client";
import { usePathname } from "next/navigation";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function LinkWrapper() {
  const link = [
    {
      name: "Opportunities",
      hash: "#opportunities",
    },
    {
      name: "Innovations",
      hash: "#innovations",
    },
    {
      name: "Our Services",
      hash: "#our-services",
    },
    {
      name: "Partners",
      hash: "#partners",
    },
  ];

  const [linkClickedState, setLinkClickedState] = useState("");

  function updateLinkState(linkClicked) {
    setLinkClickedState(linkClicked);
  }

  // useEffect(() => {
  //   const linkClicked =
  //     window.location.hash === "" ? "#opportunities" : window.location.hash;
  //   updateLinkState(linkClicked);
  // }, []);

  useEffect(() => {
    function handleScroll() {
      const scrollPosition = window.scrollY;
      const activeLink = link.find((e) => {
        const section = document.querySelector(e.hash);
        if (section) {
          const sectionTop = section.offsetTop - 300;
          const sectionBottom = sectionTop + section.offsetHeight;
          return scrollPosition >= sectionTop && scrollPosition < sectionBottom;
        }
        return false;
      });

      if (activeLink) {
        updateLinkState(activeLink.hash);
      }
    }
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  
  const handleClick = (e, hash) => {
    e.preventDefault();
    setLinkClickedState(e.hash);
    window.location.hash = hash;
    document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
  };
 
  console.log(linkClickedState, "setLinkClickedState")

  return (
    <div className="py-4 text-center">
      {link.map((e, i) => (
        <Link
          href={e.hash}
          key={i.hash}
          // onClick={() => {
          //   // setLinkClickedState(e.hash);
          // }}
          onClick={(event) => handleClick(event, e.hash)}
          className={` py-2 lg:px-11 px-8 border border-[#576066] lg:mr-8 mr-4 inline-block text-xs tracking-[1.2px] uppercase font-medium text-[#576066] ${
            linkClickedState === e.hash ? "bg-jade-50 text-[#ffffff]" : ""
          }`}
        >
          {e.name} 
        </Link>
      ))}
    </div>
  );
}
