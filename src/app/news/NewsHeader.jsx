"use client"
export default function NewsHeader() {
    return (
        <section>
            <div className="relative">
                <div className="container">
                    <div className="pt-20 md:pt-36 h-[373px] md:h-[500px]">
                        <div className="relative z-40 text-white max-w-5xl">
                            <h1 className="text-size-21 md:text-2xl font-extrabold uppercase">
                                News And Stories
                            </h1>
                            <p className="text-size-21 md:text-size-32 leading-snug mt-4">
                                From Farm to Future: Stay up-to-date with the ever-changing
                                world of agriculture through our news page.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="bg-news-bg-xs bg-news-bg-sm md:bg-news-bg-lg bg-no-repeat md:bg-center bg-cover bg-agri-radial absolute top-0 bottom-0 z-20 left-0 right-0 h-[530px] md:h-[600px]"></div>
        </section>
    )
}