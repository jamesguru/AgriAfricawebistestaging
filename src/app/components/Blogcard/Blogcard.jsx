"use client";
import { RouteSelect, getPosts, removeTags } from "@/utils";
import Link from "next/link";
import { useEffect, useState } from "react";
import { NewsPromotionSkeleton } from "@/utils";
import { usePathname } from "next/navigation";
import moment from "moment";

const Blogcard = ({ width, slice, limit, action, page, postIdData }) => {
  const pathName = usePathname();
  const [newsCard, setNewsCard] = useState([]);
  const [blogStatus, setBlogStatus] = useState(true);
  async function getNewsPr(limit = 4) {
    try {
      const data = await getPosts({
        limit,
        type:
          pathName === "/innovations" ||
          (page !== undefined && page === "innovations")
            ? "INNOVATION"
            : "NEWS",
        showIn: "ALL",
        page: action?.pagination?.currentPage,
      });
      if (typeof action !== "undefined" && data.status) {
        action.pagination.actionMethod({
          ...data.pagination,
          current_page: 1,
          status: data.data.length > 0 ? true : false,
        });
      }
      let filterData = data.data;
      if (typeof postIdData !== "undefined") {
        filterData = data.data.filter((v) => v.id !== postIdData).slice(0, 4);
      }

      setNewsCard([...filterData]);
      setBlogStatus(false);
    } catch (e) {
      if (typeof action !== "undefined") {
        action.pagination.actionMethod({
          // ...data.pagination,
          current_page: 1,
          status: false,
        });
      }
    }
  }

  useEffect(() => {
    setBlogStatus(true);
    getNewsPr(limit);
  }, [limit, action?.pagination?.currentPage]);

  return (
    <>
      {blogStatus ? (
        <NewsPromotionSkeleton />
      ) : (
        newsCard.map((blogData, i) => {
          console.log(blogData.createdAt, "createdAt");
          const formattedDate = moment(blogData.createdAt).format(
            "DD MMMM YYYY"
          );
          console.log(formattedDate, "formattedDate");
          return (
            <Link
              key={i}
              className="group md:mt-0 mt-2 blog-post"
              href={RouteSelect.newsPr.page + "/" + blogData.slug}
            >
              <div>
                <img
                  width={width}
                  src={
                    blogData.media === null
                      ? "/no-image-icon-6.png"
                      : blogData.media.url
                  }
                  alt={blogData.title}
                  className="w-full object-cover h-48"
                />
              </div>
              <div className="text-sm p-5 flex flex-col gap-y-1.5 bg-black-03">
                {/* <h4 className="text-jade-50 font-bold h-[80px] overflow-hidden text-ellipsis">
                {blogData.title.length > 100 ? blogData.title.slice(0, 100) + "..." : blogData.title}
              </h4> */}
                <Link
                  href={RouteSelect.newsPr.page + "/" + blogData.slug}
                  className="hover:underline"
                >
                  <h4 className="text-jade-50 font-bold h-[80px] overflow-hidden text-ellipsis">
                    {blogData.title.length > 100
                      ? blogData.title.slice(0, 50) + "..."
                      : blogData.title}
                  </h4>
                </Link>
                <h1>{formattedDate}</h1>

                {removeTags(blogData.content).slice(0, 20) + "..."}
              </div>
            </Link>
          );
        })
      )}
    </>
  );
};

export default Blogcard;
