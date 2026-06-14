
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'
import { usePathname } from 'next/navigation'

export const UpdateBlogSkeleton = function ({
    count
}) {
    return (
        <SkeletonTheme baseColor="#004e2c" highlightColor="#126832">
            {
                new Array((count ?? 4)).fill(null).map((e, i) => (
                    <div key={i}
                        className="flex gap-1.5 items-center p-6 rounded-lg bg-jade-60"
                    >
                        <div>
                            <h3 className="text-size-15 font-bold uppercase md:tracking-[1.5px] tracking-[1.2px]">
                                <Skeleton height={15} width={300} />
                            </h3>
                            <p className="text-sm font-normal mt-1.5">
                                <Skeleton height={10} width={300} count={3} />
                            </p>
                        </div>
                    </div>
                ))
            }
        </SkeletonTheme>
    )
}


export const StretegicPartnerSkeleton = function ({
    count
}) {
    return (
        <SkeletonTheme highlightColor='#c7c5c5'>
            <div className="flex gap-7 md:overflow-hidden overflow-x-scroll">
                {new Array((count ?? 5)).fill(null).map((p, i) => {
                    return (
                        <div
                            key={i}
                            className="h-[108px] bg-[rgba(0,0,0,0.04)] w-full"
                        >
                            <Skeleton height={100} width={226} />
                        </div>
                    );
                })}
            </div>
        </SkeletonTheme>
    )
}


export const NewsPromotionSkeleton = function ({
    count
}) {
    return (
        <SkeletonTheme highlightColor='#D3D3D3'>
            {
                new Array((count ?? 8)).fill(null).map((e, i) => (
                    <div key={i} className="group">
                        <div>
                            <Skeleton height={"220px"} width={"100%"} />
                        </div>
                        <div className="text-sm p-5 flex flex-col gap-y-1.5 bg-black-03">
                            <h4 className="text-jade-50 font-bold">
                                <Skeleton height={15} width={180} />
                            </h4>
                            <p>
                                <Skeleton height={10} width={"100%"} count={3} />
                            </p>
                        </div>
                    </div>
                ))
            }
        </SkeletonTheme>
    )
}

export const ExportDateCounterSkeleton = function ({
    count
}) {
    return (
        <SkeletonTheme baseColor="#004e2c" highlightColor="rgba(59,173,44,0.28)">
            <div className="flex gap-4 md:gap-[22px] flex-wrap uppercase font-light mt-4">
                {
                    new Array((count ?? 3)).fill(null).map((_, index) => (
                        <div key={index} className="px-3.5 md:px-5 py-2 bg-[rgba(58,173,44,0.38)]">
                            <p className="text-xs md:text-base capitalize">
                                <span className="text-3xl md:text-[42px] font-normal mr-2 inline-block">
                                    <Skeleton height={40} width={10} />
                                </span>
                                <Skeleton height={7} width={60} />
                            </p>
                        </div>
                    ))
                }
            </div>
        </SkeletonTheme >
    )
}

export const SingleLineTextSkeleton = function ({
    baseColor
}) {
    return (
        <SkeletonTheme baseColor={baseColor} highlightColor='#d3d0d763'>
            <Skeleton height={10} width={300}></Skeleton>
        </SkeletonTheme>
    )
}

export const AboutUsSkeleton = function ({
    count
}) {
    return (
        <SkeletonTheme baseColor="#e3f2da" highlightColor="#004E2C">
            {
                new Array(count ?? 4).fill(null).map((e, i) => (
                    <div key={i} className="bg-moss-10 py-5 md:px-10 mb-4 px-7">
                        <p className="md:text-lg text-base font-bold leading-6 pb-3 text-jade-50">
                            <Skeleton height={8} width={50} />
                            <Skeleton highlightColor='#002716' height={2} width={400} count={2} />
                        </p>
                    </div>
                ))
            }
        </SkeletonTheme>
    )
}

export const SeminarViewSkeleton = function ({
    count
}) {
    const pathName = usePathname()
    return (
        <SkeletonTheme >
            {
                <div className={`${pathName === "/visit" ? "" : "md:py-20 py-12 "} `}>
                    <div className={`bg-white   ${pathName === "/visit" ? "" : "md:px-[72px] px-5 md:py-10 pb-16 py-12 relative z-50 md:-mt-44 "}`}>
                        {new Array(count ?? 4).fill(null).map((e, i) => (
                            <div
                                key={i}
                                className={` ${pathName === "/visit"
                                    ? "md:flex  mt-5 px-3 py-10"
                                    : "md:flex  py-7 px-7  mt-5 w-full"
                                    }  items-center drop-shadow-lg bg-white  `}
                            >
                                <Skeleton
                                    width={`${pathName === "/visit" ? "200px" : "300px"
                                        }`}
                                    height={`${pathName === "/visit" ? "200px" : "300px"
                                        }`}
                                />
                                <div className="flex flex-col p-4 leading-normal justify-start items-start w-full">
                                    <div className="">
                                        <h5
                                            className={
                                                "text-xl font-bold tracking-tight text-green-700 dark:text-white"
                                            }
                                        >
                                            <Skeleton
                                                width={"120px"}
                                                height={"10px"}
                                            />
                                        </h5>
                                        <span
                                            className="p-0.5 text-primary-blue font-bold"
                                            type="button"
                                        >
                                            <Skeleton
                                                width={"80px"}
                                                height={"10px"}
                                            />
                                        </span>
                                    </div>
                                    <div className="mt-4 space-y-1 mb-2">
                                        <p className={` font-normal text-gray-700 dark:text-gray-400 ${pathName === "/visit"
                                            ? "line-clamp-2 "
                                            : "line-clamp-none "
                                            }   `}>
                                            <Skeleton
                                                width={"350px"}
                                                height={"10px"}
                                            />
                                            <Skeleton
                                                width={"300px"}
                                                height={"10px"}
                                            />
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            }
        </SkeletonTheme>
    )

}