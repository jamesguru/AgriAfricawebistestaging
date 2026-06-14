import BlogCardWrapper from "./BlogCardWrapper";
import { BLOG_SLICE_CONTENT, PAGEMEDIA } from '../../utils/index'
import GlobalHeader from '../../components/Header/GlobalHeader'

export const metadata = {
    title: PAGEMEDIA,
    description: PAGEMEDIA,
}

const page = () => {

    return (
        <>
            <GlobalHeader type="news-bg" title="News And Stories" description="From Farm to Future: Stay up-to-date with the ever-changing world of agriculture through our news page." />

            <section>
                <div className="container">
                    <div className="mt-3 md:mt-0 sm:mt-0">
                        <h2 className="text-size-21 md:text-size-32 text-jade-50 font-extrabold">
                            Stay Ahead with Agri Africa
                        </h2>
                        <p className="text-sm md:text-base mt-4 md:mt-8">
                            Here, we feature news about us and inspiring stories from all over
                            the world. As a true believer in building a community of
                            agricultural innovators in Africa, we strive to bring you the most
                            relevant updates, innovations, and trends in the industry. From
                            cutting-edge farming practices to agri-tech advancements, we've
                            got you covered. Happy reading!
                        </p>
                    </div>
                    <BlogCardWrapper slice={BLOG_SLICE_CONTENT} limit={8}  />
                </div>
            </section>
        </>
    );
};

export default page;
