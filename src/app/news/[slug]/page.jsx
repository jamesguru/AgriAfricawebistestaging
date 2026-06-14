import {
  BLOG_SLICE_CONTENT,
  PROJECTNAME,
  generateMetaTitle,
  getIndividualPost,
  removeTags,
} from "@/utils";
import BlogContent from "@/app/news/[slug]/BlogContent";
import { myImage } from "@/assets/images";
import { Suspense } from "react";

export async function generateMetadata({ params }) {
  let postData = {};
  let meta = {
    title: "",
    description: "",
  };

  try {
    postData = await getIndividualPost({ slug: params.slug });
    if (postData.status) {
      meta.title = postData.data.title;
      meta.description = removeTags(postData.data.content).slice(
        0,
        BLOG_SLICE_CONTENT
      );
    }
  } catch (e) { }
  return {
    title: meta.title !== "" ? generateMetaTitle(meta.title) : PROJECTNAME,
    authors: PROJECTNAME,
    description: meta.description,
    keywords: ["news", "blogs"],
  };
}

export default async function Blog(props) {
  const { slug } = props.params;
  let postData = await getIndividualPost({ slug });

  return (
    <>
    <Suspense>
      <div className="bg-green-600 bg-no-repeat lg:bg-center bg-cover absolute top-0 bottom-0 z-20 left-0 right-0 justify-between h-[170px]"></div>
      {/* <img src={myImage} className="h-60 w-full object-cover lg:h-80 xl:h-96" /> */}
      {!(postData?.data?.bannerImage == "undefined" | null) && (
        <img
          src={
            postData.data.bannerImage
          }
          className="h-40 w-full object-cover md:h-40 lg:h-52 xl:h-52"
        />
      )}
      {/* <img
        src={
          postData.data.bannerImage == null
            ? myImage
            : postData.data.bannerImage
        }
        className="h-40 w-full object-cover md:h-40 lg:h-52 xl:h-52"
      /> */}

      <div className="max-w-[992px] flex flex-col justify-center mx-auto">
        {/* <h1 className=" text-3xl font-bold items-center flex w-full text-center ml-[21rem]  mt-3 text-jade-50">
          {postData.data.title ?? "News And Stories"}
        </h1> */}
        <h1 className="text-2xl  lg:text-3xl xl:text-4xl font-bold mt-3 text-jade-50 pl-3  md:mt-6  pt-5 ">
          {postData?.data?.title ?? "News And Stories"}
        </h1>

        {postData?.data&&<BlogContent slug={slug} postData={postData} />}
      </div>
      {/* <GlobalHeader type="news-bg" title={postData.data.title ?? "News And Stories"} description={postData.data.subTitle ?? "From Farm to Future: Stay up-to-date with the ever-changing world of agriculture through our news page."} /> */}
      </Suspense>
    </>
  );
}
