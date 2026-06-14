import { ExportDateCounterSkeleton } from "@/utils";

export const ExpoDateCounter = ({
    venuDate, venuDetails
}) => {

    function calculateExpoDuration(startDate, endDate) {
        const timeDifference = endDate - startDate;
        const months = Math.floor(timeDifference / (1000 * 60 * 60 * 24 * 30.44));
        const remainingMilliseconds = timeDifference - months * (1000 * 60 * 60 * 24 * 30.44);
        const days = Math.floor(remainingMilliseconds / (1000 * 60 * 60 * 24));
        const remainingMilliseconds2 = remainingMilliseconds - days * (1000 * 60 * 60 * 24);
        const hours = Math.floor(remainingMilliseconds2 / (1000 * 60 * 60));

        return [
            { diff: months, name: "months" },
            { diff: days, name: "days" },
            { diff: hours, name: "hours" },
        ];
    }

    const currentDate = new Date();
    const targetDate = new Date(venuDate ?? "2025-05-24T12:00:00");
    const dateDifference = calculateExpoDuration(currentDate, targetDate);

    if (!venuDetails.status) return <ExportDateCounterSkeleton />

    const dateCounter =
        <div className="flex gap-2 md:gap-[22px] flex-wrap uppercase font-light mt-4">
            {dateDifference.map((time, index) =>
                time.diff === 0 && time.name == "years" ? null :
                    (
                        <div key={index} className="px-3.5 md:px-5 py-2 bg-[rgba(58,173,44,0.38)]">
                            <p className="text-xs md:text-base capitalize">
                                <span className="text-3xl md:text-[42px] font-normal md:mr-2 inline-block">
                                    {time.diff}
                                </span>
                                {time.name}
                            </p>
                        </div>
                    )
            )}
        </div>
    return dateCounter;
};

export const OverviewCounter = () => {
    return (
        <>
            <div className="pt-5 pb-4">
                <span className="text-4xl block">10+</span>
                <p className="font-bold mt-1">Countries</p>
            </div>
            <div className="pt-5 pb-4">
                <span className="text-4xl block">200+</span>
                <p className="font-bold mt-1 ">Exhibitors</p>
            </div>
            <div className="pt-5 pb-4">
                <span className="text-4xl block">5,000+</span>
                <p className="font-bold mt-1">Visitors</p>
            </div>
            <div className="pt-5 pb-4">
                <span className="text-4xl block">10+</span>
                <p className="font-bold mt-1">Strategic Partners</p>
            </div>
        </>
    )
}
