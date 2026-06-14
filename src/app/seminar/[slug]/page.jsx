import React from 'react'
import SeminarForm from './registerForm';
import { BLOG_SLICE_CONTENT, PROJECTNAME, generateMetaTitle, getIndividualSeminar, removeTags } from '@/utils';


export async function generateMetadata({
  params
}) {
  let postData = {}
  let meta = {
    title: "",
    description: ""
  }
  try {
    const postData = await getIndividualSeminar({ code: params.slug });
    if (postData.status) {
      meta.title = postData.data.topic;
      // console.log(postData.data.description)
      meta.description = removeTags(postData.data.description).slice(0, BLOG_SLICE_CONTENT);
    }
  } catch (e) {

  }
  return {
    title: meta.title !== "" ? generateMetaTitle(`${meta.title} | Seminar Registration`) : `${PROJECTNAME} | Seminar Registration`,
    authors: PROJECTNAME,
    description: meta.description,
    keywords: ['news', 'blogs', 'seminar', 'agriafrica', 'exhibition']
  }
}

const page = () => {
  return (
    <>
      <section>
        <div className="relative">
          <div className="container">
            <div className="relative z-40 text-white max-w-xl md:pb-0 py-20 md:pt-28 h-[350px] md:h-[443px]">
              <h2 className="text-2xl font-extrabold tracking-[1.2px] uppercase pb-4">
                Cultivating Success in Africa’s Agricultural
              </h2>
              <h1 className="text-lg font-normal leading-6">
                Our mission is to empower farmers and delight consumers by
                transforming how food is grown, delivered, and enjoyed.
              </h1>
            </div>
          </div>
        </div>
        <div className="bg-Register bg-no-repeat lg:bg-center bg-cover absolute top-0 bottom-0 z-20 left-0 right-0 lg:h-[600px] md:h-[586px] h-[516px]"></div>
      </section>
      <section className="bg-primary-blue">
        <div className="container">
          <SeminarForm />
        </div>
      </section>
    </>
  );
}

export default page