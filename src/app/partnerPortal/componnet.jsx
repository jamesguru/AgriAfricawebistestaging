"use client";
import { Logo } from "@/assets/images";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";

const Componnet = () => {
  const router = useRouter();
  return (
    <div className=" h-screen justify-center items-center flex">
      <div className="h-full w-full gap-10  items-center z-10  bg-primary-blue flex flex-col justify-center text-center">
        <Link href="/">
          <img
            src={Logo}
            width={300}
            height={300}
            priority={"true"}
            alt="Logo of Agri Africa Website"
          />
        </Link>
        <p className="text-4xl font-bold text-primary-orange mb-6">Partner Portal</p>
        <p className="text-7xl font-bold text-white text-center">Coming Soon..</p>
        <Link
          className={`bg-moss-50 hover:bg-moss-60 border my-4  p-3 font-bold border-moss-50 hover:border-moss-60 flex items-center gap-2 text-base text-center text-white`}
          href="/"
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
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default Componnet;
