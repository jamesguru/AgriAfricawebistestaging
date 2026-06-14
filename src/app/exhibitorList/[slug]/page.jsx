"use client"
import ExhibitorCard from "./exhibitorCard";



const page = () => {
  return (
    <>
      <section>
        <div className="relative">
          <div className="container">
            <div className="relative z-40 text-white max-w-xl md:pb-0 py-20 md:pt-28 h-[350px] md:h-[443px]">
              <h2 className="text-2xl font-extrabold tracking-[1.2px] uppercase pb-4 ">
              </h2>
            </div>
          </div>
        </div>
        <div className="bg-Register bg-no-repeat lg:bg-center bg-cover absolute top-0 bottom-0 z-20 left-0 right-0 lg:h-[600px] md:h-[586px] h-[516px]"></div>
      </section>
      <section className="bg-primary-orange">
        <div className="container">
          <ExhibitorCard />
        </div>
      </section>
    </>
  );
};

export default page;
