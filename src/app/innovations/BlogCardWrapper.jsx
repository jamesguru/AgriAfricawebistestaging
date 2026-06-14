"use client"

import { useState } from "react";
import Blogcard from "../components/Blogcard/Blogcard";
import Pagination from "../../components/Pagination/Pagination";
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
            <div className="md:grid block gap-x-4 gap-y-4 md:gap-y-8 md:grid-cols-4 pt-10 lg:pt-20">
                <Blogcard limit={limit} slice={slice} action={{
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