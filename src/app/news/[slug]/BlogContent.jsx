"use client";
import BlogCardWrapper from "../BlogCardWrapper";
import moment from "moment";
import HeaderMenu from '../../../components/Header/HeaderMenu'
import "./content.css";
// import { useRouter } from 'next/router'
export default function BlogContent({ postData, slug }) {
  // const router = useRouter();
  // const data = router.query;
  const formattedDate = postData?.data?.createdAt?moment(postData?.data?.createdAt).format("DD MMMM YYYY"):"";
  return (
    <>
      {/* <HeaderMenu /> */}
      {postData?.status ? (
        <main className="pt-8 pb-16 lg:pt-16 lg:pb-24 bg-white dark:bg-gray-900 antialiased">
          <div className="container flex justify-between px-4 mx-auto max-w-5xl ">
            <article className="mx-auto w-full max-w-7xl format format-sm sm:format-base lg:format-lg format-blue dark:format-invert">
              {/* <header className="mb-4 lg:mb-6 not-format">
                                <h1 className="text-size-21 md:text-size-32 text-jade-50 font-extrabold">
                                    {postData.data.title}
                                </h1>
                                {
                                    postData.data.subTitle !== ""
                                        ?
                                        <p className="text-sm md:text-base mt-2 md:mt-8">{postData.data.subTitle}</p>
                                        : false
                                }
                                {
                                    postData.data.media !== null ? (<div className="py-10">
                                        <img src={postData.data.media.url} width={"100%"} />
                                    </div>) : <></>
                                }
                            </header> */}
              {/* {console.log(">>>>>>>>>>",data.newsCard)} */}

              {/* orignal code */}

              {/* <div className="pb-6">
                <img src={postData?.data?.media?.url}></img>
                <div
                dangerouslySetInnerHTML={{
                  __html: postData.data.content,
                }}
                className="text-justify blog-content"
              ></div>
              </div> */}

              <div className="pb-6 flex flex-col md:flex-row">
                <img
                  src={postData?.data?.media?.url}
                  className="mb-4 md:mb-0 w-[260px] h-[500%] pr-16 align-middle"
                ></img>
                <div className="text-justify blog-content md:w-2/3">
                  <b>{formattedDate}</b>
                  <div
                    dangerouslySetInnerHTML={{ __html: postData.data.content }}
                  ></div>
                </div>
              </div>

              {/* <div
                dangerouslySetInnerHTML={{
                  __html: postData.data.content,
                }}
                className="text-justify blog-content"
              ></div> */}

              <div className="mt-20">
                <h2 class="md:text-size-32 text-size-22 max-w-md font-extrabold text-jade-50 md:leading-[42px] leading-8">
                  Other Articles
                </h2>
                <BlogCardWrapper limit={8} postId={postData?.data?.id} />
              </div>
            </article>
          </div>
        </main>
      ) : (
        <></>
      )}
    </>
  );
}
