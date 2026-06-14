    import { getInterest } from "@/utils";
    import { useEffect, useMemo, useState } from "react";

    export default function VisitorInterest({
    behavious,
    data,
    touched,
    errors,
    onOtherInterestChange,
    isFormSubmitted,
    onblur
    }) {
    const [interest, setInterest] = useState({
        status: false,
        data: [],
        message: "processing ..."
    });

    const [showOtherInterest, setShowOtherInterest] = useState(false);
    const [otherInterestValue, setOtherInterestValue] = useState("");

    const interestData = useMemo(() => data.interestData, [data]);
    console.log(interestData);

    

    const { categoryStat: setInterestData, otherInterestStat: setIsOtherInterest } =
        behavious;

     console.log(showOtherInterest , "showOtherInterest") 
     console.log(isFormSubmitted , "isFormSubmitted")  

    function onChangeYourInterest(e) {
        const defaultInterestData = [...interestData?.companyCategoryIds];
         let otherInterest = interestData.otherInterest
         otherInterest = ""


        if(e.target.dataset.code === "other" && event?.target?.checked){
            setShowOtherInterest(true)
        }
        if(e.target.dataset.code === "other" && !event?.target?.checked){
            setShowOtherInterest(false)
            setOtherInterestValue("")
            setIsOtherInterest("")
        }
        if (isFormSubmitted) {
            setShowOtherInterest(false);
            setOtherInterestValue("");
          }

        if (e.target.checked) {
        defaultInterestData.push(e.target.value);
        setInterestData(e);
        } else {
        defaultInterestData.splice(
            defaultInterestData.findIndex((v) => v === e.target.value),
            1
        );
        setInterestData(e);
        }
    }

    async function fetchInterest() {
        let interestCategory = {
        status: false,
        data: [],
        message: "processing ..."
        };
        try {
        interestCategory = await getInterest();
        } catch (e) {}
        setInterest({
        ...interestCategory
        });
    }

    function onOtherInputChange(e) {
        setOtherInterestValue(e.target.value);
        onOtherInterestChange(e.target.value);
        setIsOtherInterest(e.target.value)
    }

    useEffect(() => {
        fetchInterest();
       
    }, []);


    return (
        <div>
        <div className="grid lg:grid-cols-5 md:grid-cols-3 grid-cols-1 md:gap-[10px] gap-4 items-start">
        {interest.status &&
            interest.data.map((i, k) => (
            <div key={k} className="py-4 px-1 bg-black/[3%] rounded">
                <div className={`flex gap-4 items-center w-40  h-7 text-xs `}>
                <input
                    type="checkbox"
                    name={"companyCategoryIds"}
                    onChange={onChangeYourInterest}
                     onBlur={onblur}
                    value={i.id}
                    data-code={i.categoryCode}
                    about={i.categoryCode}
                    className="w-6 h-6 bg-inherit teaxt-sm  focus:ring-0 focus:ring-offset-0 focus-within:ring-0 cursor-pointer bg-cover border-0 bg-checkbox checked:bg-check-filled checked:bg-inherit checked:bg-cover"
                />
                {i.categoryName ?? ""}
                </div>
            </div>
            ))}
        </div>
        {!isFormSubmitted && showOtherInterest ? (
            <div className="mt-1 rounded-md sm:mt-0 w-full">
            <input
                type="text"
                id="otherInterest"
                name="otherInterest"
                onBlur={onblur}
                className={`rounded text-sm font-normal leading-5 py-4 px-4 mt-2 capitalize text-gray bg-black/[3%] border border-black/[12%] w-1/2 focus:ring-none focus:outline-none focus:ring-transparent focus:border-black/[12%]   ${
                touched?.companyName && Boolean(errors?.companyName)
                    ? "border-red-600"
                    : " border border-black/[12%]"
                }`}
                placeholder="Enter Your Interest"
                onChange={(e) => {
                    onOtherInterestChange(e)
                    onOtherInputChange(e)
                }}
                value={otherInterestValue}
            />
            </div>
        ): null}
        </div>
        
    );
    }
