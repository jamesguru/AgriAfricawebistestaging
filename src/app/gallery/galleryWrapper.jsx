"use client"

import { useState } from "react";
import Pagination from "../../components/Pagination/Pagination";
import Blogcard from "./galleryCard";

export default function BlogCardWrapper({
    limit, slice
}) {
    const [pagination, setPagination] = useState({
        status: false
    })

    const [currentPage, setCurrentPage] = useState(1)

    function setPage(pageNO) {
        setCurrentPage(pageNO)
    }

    return (
        <>
            <div className="md:grid block gap-x-4 max-w-screen-lg lg:mx-auto  md:grid-cols-4 z-20 pt-40 mx-3">
                <Blogcard limit={4} slice={slice} action={{
                    pagination: {
                        actionValue: pagination,
                        actionMethod: setPagination,
                        currentPage
                    }
                }} />
            </div>
            {
                pagination.status ? (

                    <Pagination setPage={setPage} currentPage={currentPage} paginationData={pagination} />

                ) : <></>
            }
        </>
    )
} 