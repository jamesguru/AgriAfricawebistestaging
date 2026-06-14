'use client'

import { useEffect, useState } from "react"
import { AboutUsSkeleton, getPageContent } from '../../utils/';

function Opportunities(props) {
    const [aboutUs, setAboutUs] = useState({
        status: false,
        message: "processing .. !",
        data: []
    })
    const [isLoading, setIsLoading] = useState(true)

    async function getAboutUsData() {
        const response = await getPageContent('ABOUTUS');
        setIsLoading(false)
        try {
            setAboutUs({
                ...response
            })
        } catch (e) {
            setAboutUs({
                ...response,
                message: "something went wrong",
                data: []
            })
            setIsLoading(false)
        }

    }
    useEffect(() => {
        getAboutUsData()
    }, [])
    return (
        <>
            {
                isLoading
                    ? <AboutUsSkeleton />
                    : (aboutUs.status && aboutUs.data.length > 0) ? (
                        <div className="mt-8">
                            {
                                aboutUs.data.map((e, i) => (
                                    <div key={i} className="bg-moss-10 py-5 md:px-10 mb-4 px-7">
                                        <p className="md:text-lg text-base font-bold leading-6 pb-3 text-jade-50">
                                            {e.title}
                                        </p>
                                        <p className="text-jade-90 md:text-base text-sm">
                                            {e.description}
                                        </p>
                                    </div>
                                ))
                            }
                        </div>
                    ) : (
                        <div className="mt-8">
                            <div className="bg-moss-10 py-5 md:px-10 mb-4 px-7">
                                <p className="md:text-lg text-base font-bold leading-6 pb-3 text-jade-50">
                                    Africa is not yet food secure.
                                </p>
                                <p className="text-jade-90 md:text-base text-sm">
                                    Africa is the world s fastest growing continent. So, there is
                                    a ready market for years to come.
                                </p>
                            </div>
                            <div className="bg-moss-10 py-5 md:px-10 mb-4 px-7">
                                <p className="md:text-lg text-base font-bold leading-6 pb-3 text-jade-50">
                                    Reliance on Global food sources can be problematic
                                </p>
                                <p className="text-jade-90 md:text-base text-sm">
                                    2022 proved that reliance on traditional global breadbaskets
                                    and result in empty African plates.[TM1] It is imperative that
                                    African farms increase their outputs of staples.
                                </p>
                            </div>
                            <div className="bg-moss-10 py-5 md:px-10 mb-4 px-7">
                                <p className="md:text-lg text-base font-bold leading-6 pb-3 text-jade-50">
                                    There is a lack of Data driven insights and decisions
                                </p>
                                <p className="text-jade-90 md:text-base text-sm">
                                    The most basic knowledge like right fit crops, production
                                    potential, consumer behaviourbehavior, and more is unknown,
                                    meaning that large-scale interventions lack an ideal knowledge
                                    base.
                                </p>
                            </div>
                            <div className="bg-moss-10 py-5 md:px-10 mb-4 px-7">
                                <p className="md:text-lg text-base font-bold leading-6 pb-3 text-jade-50">
                                    Agricultural practices (from production to marketing) need
                                    modernizing.
                                </p>
                                <p className="text-jade-90 md:text-base text-sm">
                                    Some statistics reveal that output per acre in Europe is up to
                                    2300% greater than in Africa. This gap can close through
                                    adoption of technology and best practices.
                                </p>
                            </div>
                        </div>
                    )
            }

        </>
    )
}

export default Opportunities