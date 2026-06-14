import {
  BLOG_SLICE_CONTENT,
  PROJECTNAME,
  generateMetaTitle,
  getIndividualPost,
  removeTags,
} from "@/utils";
import NewsHeader from "../NewsHeader";
import BlogContent from "./BlogContent";
import GlobalHeader from "../../../components/Header/GlobalHeader";
import Head from "next/head";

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
      <GlobalHeader
        type="news-bg"
        title={postData.data.title ?? "News And Stories"}
        description={
          postData.data.subTitle ??
          "From Farm to Future: Stay up-to-date with the ever-changing world of agriculture through our news page."
        }
        bgimage={
          typeof postData.data?.media?.url !== "undefined"
            ? postData.data?.media?.url
            : ""
        }
      />
      <BlogContent slug={slug} postData={postData} />
      <Head>
        {/* Google Add sense Manager */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-17168731277"
        ></script>

        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'AW-17168731277');`,
          }}
        ></script>


        {/* Google analytics  */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-PS7P029RLQ"
        ></script>

        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-PS7P029RLQ');`,
          }}
        ></script>


      </Head>
    </>
  );
}
