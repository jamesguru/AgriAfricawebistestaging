"use client"

import { GreenButton } from "@/components/Buttons/Buttons";
import { RouteSelect, fetchSeminarList } from "@/utils";
import { useEffect, useState } from "react"

export default function TablistSeminar() {

    const [seminarList, setSeminarList] = useState({
        status: false,
        data: [],
        message: "processing..!"
    });

    async function getSEminarList() {
        try {
            const reponse = await fetchSeminarList()
            setSeminarList({
                ...reponse
            })
        } catch (e) {
            setSeminarList({
                status: false,
                message: "something went wrong",
                data: []
            })
        }
    }

    useEffect(() => {
        getSEminarList()
    }, [])
    // console.log(seminarList)
    return (
        <>
            {
                seminarList.status && seminarList.data.map((list, i) => (
                    <div key={i} className="flex mt-9 flex-col items-center bg-white  rounded-lg shadow md:flex-row  hover:bg-gray-100 dark:border-gray-700  dark:hover:bg-gray-700 px-7">
                        <img className="object-cover w-full h-96 md:h-full md:w-48 " src={list.document} alt="" />
                        <div className="flex flex-col justify-between p-4 leading-normal">
                            <div className="justify-around">
                                <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">{list.topic}</h5>
                                <GreenButton className="p-0.5 hover:bg-primary-blue bg-primary-blue border-none" type="button">{list.time.toUpperCase()}</GreenButton>
                            </div>
                            <p className="my-3 font-normal text-gray-700 dark:text-gray-400">{list.description}</p>
                            <GreenButton className="py-2.5 px-3.5 w-fit" onClick={() => {
                                window.location.href = `${RouteSelect.seminar.page}/${list.seminarCode}`
                            }} type="button">View Deatils</GreenButton>
                        </div>
                    </div >
                ))
            }
        </>
    )
}