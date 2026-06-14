"use client"

import { getPageContent } from "@/utils"
import { useEffect, useState } from "react"

export default function TablistOverviewExhibit() {

    const [visitOverview, setVisitOverview] = useState({
        status: false,
        message: "processing ...!",
        data: []
    })


    async function getVisitData() {
        try {
            const response = await getPageContent('EXHIBIT')
            setVisitOverview({
                ...response
            })
        } catch (e) {
            setVisitOverview({
                status: false,
                message: "something went wrong",
                data: []
            })

        }
    }

    useEffect(() => {
        getVisitData()
    }, [])

    return (<>
        {
            visitOverview.status && visitOverview.data.length > 0 ? visitOverview.data.map((o, i) => (
                <div key={i}>
                    <h2 className="text-size-21 md:text-2xl text-jade-50 font-extrabold leading-10">
                        {o.title}
                    </h2>
                    <p className="mt-2 md:mt-4">
                        {o.description}
                    </p>
                </div>        
            )) : ( 
                <>
                    <div>
                        <h2 className="text-size-21 md:text-2xl text-jade-50 font-extrabold leading-10">
                            Conference Topics
                        </h2>
                        <p className="mt-2 md:mt-4">
                            For too long, farming has rarely been perceived as an empowering
                            or aspirational vocation. At Agri-Africa, we are determined to
                            rewrite this narrative. We are doing this by discovering
                            weaknesses within agricultural value chains and collaborating with
                            innovative partners to solve these challenges.
                        </p>
                    </div>
                    <div>
                        <h2 className="text-size-21 md:text-2xl text-jade-50 font-extrabold leading-10">
                            B2B Networking
                        </h2>
                        <p className="mt-2 md:mt-4">
                            For too long, farming has rarely been perceived as an empowering
                            or aspirational vocation. At Agri-Africa, we are determined to
                            rewrite this narrative. We are doing this by discovering
                            weaknesses within agricultural value chains and collaborating with
                            innovative partners to solve these challenges.
                        </p>    
                    </div>
                    <div>
                        <h2 className="text-size-21 md:text-2xl text-jade-50 font-extrabold leading-10">
                            Top 10 Innovations
                        </h2>
                        <p className="mt-2 md:mt-4">
                            For too long, farming has rarely been perceived as an empowering
                            or aspirational vocation. At Agri-Africa, we are determined to
                            rewrite this narrative. We are doing this by discovering
                            weaknesses within agricultural value chains and collaborating with
                            innovative partners to solve these challenges.
                        </p>
                    </div>
                    <div>
                        <h2 className="text-size-21 md:text-2xl text-jade-50 font-extrabold leading-10">
                            Event Hosting
                        </h2>
                        <p className="mt-2 md:mt-4">
                            For too long, farming has rarely been perceived as an empowering
                            or aspirational vocation. At Agri-Africa, we are determined to
                            rewrite this narrative. We are doing this by discovering
                            weaknesses within agricultural value chains and collaborating with
                            innovative partners to solve these challenges.
                        </p>
                    </div>
                </>
            )
        }
    </>)
}