"use client";
import "./horizontalScroll.css";

export const HorizontalScroll = ({ partners, onClick, speed = 800000 }) => {
  console.log(partners);
  const repeatCount = 18;
  const longarr = Array.from({ length: repeatCount }, () => partners).flat();

  return (
    <div className="inner">
      <div className="wrapper">
        <section className="section1" style={{ "--speed": `${speed}ms` }}>
          {longarr.map((p, i) => (
            <div
              key={i}
              className="h-[108px] bg-[rgba(0,0,0,0.02)] min-w-[180px] w-[180px] flex-shrink-0 px-6 flex items-center justify-center"
              style={{ aspectRatio: "16 / 9" }}
            >
              <img
                src={p.src}
                onClick={() => onClick(p)}
                className="partner-img -fluid h-full object-contain mx-auto aspect-video cursor-pointer"
                alt={p.alt}
                height={108}
              />
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};
