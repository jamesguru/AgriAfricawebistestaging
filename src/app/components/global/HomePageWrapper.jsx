'use client'

import {
    WhiteBlackbtn, GreenButton
} from "@/components/Buttons/Buttons";
import UpdatesBlogs from "@/components/Home/UpdatesBlogs";
import Strategicpartners from "@/components/Strategic_partners/Strategicpartners";
import { RouteSelect } from '@/utils';
import { usePathname } from "next/navigation";
import { useState } from "react";

export const ButtonWrapper = function ({ type ,label}) {
    return (
        <WhiteBlackbtn
            onClick={() => {
                if (type === "expo") {
                    window.location.href = RouteSelect.expo.page
                }
            }}
            type={"button"}
            className="py-2 px-[14px] flex sm:mt-0 mt-3 group items-center md:whitespace-nowrap md:text-center text-left border border-[#1A1A1A] text-[#1A1A1A]"
        >
           {label?? "Agri Africa Expo and Conference"}
            <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="ml-2"
            >
                <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M7.62615 4.29289C8.01667 3.90237 8.64983 3.90237 9.04036 4.29289L14.0404 9.29289C14.4309 9.68342 14.4309 10.3166 14.0404 10.7071L9.04036 15.7071C8.64983 16.0976 8.01667 16.0976 7.62615 15.7071C7.23562 15.3166 7.23562 14.6834 7.62615 14.2929L11.919 10L7.62615 5.70711C7.23562 5.31658 7.23562 4.68342 7.62615 4.29289Z"
                    className="fill-[#22282F] group-hover:fill-[#fff]"
                />
            </svg>
        </WhiteBlackbtn>
    )
}

export const ButtonGreenWrapper = function ({ type }) {
    return (
        <GreenButton
            onClick={() => {
                if (type === "aboutUs") {
                    window.location.href = RouteSelect.about.page
                }
            }}
            type={"button"}
            className="py-2 px-[14px] whitespace-nowrap"
        >
            ABOUT US
        </GreenButton>
    )
}

export const StrategicPartnersWrapper = function () {
    const pathName = usePathname();
    const isStrategicPartner = pathName === "/strategic-partners";

    return (
        isStrategicPartner ? <></> : <Strategicpartners />
    )
}

export const UpdateBlogsWrapper = function () {
    const [isUpdateWrapper, setIsUpdateWrapper] = useState(true);
    return (
        <>
            {
                isUpdateWrapper ? (
                    <UpdatesBlogs behavior={{ updateWrapperState: setIsUpdateWrapper }} />
                ) : <></>
            }
        </>
    )
}