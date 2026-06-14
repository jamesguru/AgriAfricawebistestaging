export default function GlobalHeader({ type, title, description, bgimage }) {
    let headerStyle = {}
    if (typeof bgimage !== "undefined" && bgimage !== "") {
        headerStyle = {
            ...headerStyle,
            background: `url('${bgimage}') no-repeat`,
            backgroundPosition: "center",
            backgroundSize: "cover"
        }
    }

    return (
        <section>
            <div className="relative">
                <div className="container">
                    <div className="pt-20 md:pt-36 h-[373px] md:h-[500px]">
                        <div className="relative z-40 text-white max-w-5xl">
                            <h1 className="text-size-21 md:text-2xl font-extrabold uppercase">
                                {title ?? ""}
                            </h1>
                            <p className="text-size-21 md:text-size-32 leading-snug mt-4">
                                {description ?? ""}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {
                type === "Aboutus" ? (
                    <div className="md:bg-expo-bg bg-no-repeat lg:bg-center bg-cover bg-Aboutus absolute top-0 bottom-0 z-20 left-0 right-0 lg:h-[600px] md:h-[586px] h-[516px] bg-Aboutus-xs"></div>
                ) : (
                    <div className={`bg-right bg-${type}-sm bg-${type}-xs md:bg-${type}-lg bg-no-repeat md:bg-center bg-cover bg-agri-radial absolute top-0 bottom-0 z-20 left-0 right-0 h-[450px] md:h-[600px]`} style={headerStyle}></div>
                )
            }

        </section>
    )
}