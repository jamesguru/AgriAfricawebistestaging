"use client"

import { useState } from "react";
import Blogcard from "../components/Blogcard/Blogcard";
import Pagination from "../../components/Pagination/Pagination";
export default function BlogCardWrapper({
    limit, slice, postId
}) {
    const [pagination, setPagination] = useState({
        status: false
    })

    const [currentPage, setCurrentPage] = useState(1)

    function setPage(pageNO) {
        setCurrentPage(pageNO)
    }

    const isShowPagination = typeof postId === "undefined" ? true : false;

    return (
        <>
            <div className="grid gap-x-4 gap-y-4 md:gap-y-8 lg:grid-cols-4 grid-cols-[repeat(auto-fit,_minmax(250px,_1fr))] pt-10 lg:pt-20 mainblog-sec">
                <Blogcard limit={limit} slice={slice} action={{
                    pagination: {
                        actionValue: pagination,
                        actionMethod: setPagination,
                        currentPage

                    }
                }} postIdData={postId} />
            </div>
            {
                pagination.status && isShowPagination ? (

                    <Pagination setPage={setPage} currentPage={currentPage} paginationData={pagination} />

                ) : <></>
            }
        </>
    )
} 