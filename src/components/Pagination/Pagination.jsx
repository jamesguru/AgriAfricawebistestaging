import { usePathname } from "next/navigation";
export default function Pagination({
    setPage,
    currentPage,
    paginationData
}) {
    const pathName = usePathname();
    return (
        <>
            {
                paginationData.last_page > 1 && <div className="flex gap-1.5 text-xs font-semibold [&>*]:rounded-md justify-center p-5 mt-2 md:mt-8">
                    <button
                        className="rounded-md"
                        onClick={() => {
                            setPage((currentPage - 1 < 1 ? 1 : currentPage - 1))                          
                        }}
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="25"
                            height="24"
                            viewBox="0 0 25 24"
                            fill="none"
                        >
                            <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M15.2071 5.29289C15.5976 5.68342 15.5976 6.31658 15.2071 6.70711L9.91421 12L15.2071 17.2929C15.5976 17.6834 15.5976 18.3166 15.2071 18.7071C14.8166 19.0976 14.1834 19.0976 13.7929 18.7071L7.79289 12.7071C7.40237 12.3166 7.40237 11.6834 7.79289 11.2929L13.7929 5.29289C14.1834 4.90237 14.8166 4.90237 15.2071 5.29289Z"
                                fill="black"
                                fillOpacity="0.56"
                            />
                        </svg>
                    </button>
                    <div>
                        <div className="flex gap-1.5 [&>*]:rounded-md">
                            {
                                Array.from({ length: paginationData.last_page }, (_, index) => 1 + index).map(pageNo => (
                                    <button onClick={() => {
                                        pathName == "/news" ? window.scrollTo({top: 0, left: 0, behavior: 'smooth'}) :""
                                        setPage(pageNo)
                                    }} key={pageNo} className={`w-6 h-6 flex items-center justify-center ${currentPage === pageNo ? 'bg-jade-50 text-white' : ''} `}>{pageNo}</button>
                                ))
                            }
                        </div>
                    </div>
                    <button
                        className="rounded-md"
                        onClick={() => {
                            setPage((currentPage + 1 > exhibitorsList.pagination.last_page ? currentPage : currentPage + 1))
                        }}
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="25"
                            height="24"
                            viewBox="0 0 25 24"
                            fill="none"
                        >
                            <path
                                fillRule="evenodd"
                                clipRule="evenodd"
                                d="M9.79289 5.29289C10.1834 4.90237 10.8166 4.90237 11.2071 5.29289L17.2071 11.2929C17.5976 11.6834 17.5976 12.3166 17.2071 12.7071L11.2071 18.7071C10.8166 19.0976 10.1834 19.0976 9.79289 18.7071C9.40237 18.3166 9.40237 17.6834 9.79289 17.2929L15.0858 12L9.79289 6.70711C9.40237 6.31658 9.40237 5.68342 9.79289 5.29289Z"
                                fill="black"
                                fillOpacity="0.56"
                            />
                        </svg>
                    </button>
                </div>
            }

        </>
    )
}