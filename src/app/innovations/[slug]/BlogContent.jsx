"use client"
import './content.css'
export default function BlogContent({ postData }) {
    return (
        <>
            {
                postData.status ? (<main className="pt-8 pb-16 lg:pt-16 lg:pb-24 bg-white dark:bg-gray-900 antialiased">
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
                            <div dangerouslySetInnerHTML={{
                                __html: postData.data.content
                            }} className="text-justify blog-content">
                            </div>
                        </article>
                    </div>
                </main>) : <></>
            }
        </>
    )
}