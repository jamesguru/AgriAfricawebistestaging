import { getCities, getState } from "@/utils";
import { useParams, usePathname } from "next/navigation";
import { memo, useMemo } from "react";

const Location = function ({ data, behavious, touched, errors }) {
  const params = usePathname();
  console.log(params, "params");
  const countryData = useMemo(() => data.country, [data]);
  const states = useMemo(() => data.state, [data]);
  const citeis = useMemo(() => data.city, [data]);
  const mainData = useMemo(() => data.mainData, [data]);

  const {
    mainStat: setMainState,
    stateStat: setStats,
    cityState: setCitites,
    countryState: setCountry,
  } = behavious;

  async function onChangeCountry(e) {
    const selectedOption = e.target.options[e.target.selectedIndex];
    const attributeValue = selectedOption.getAttribute("data-countryid");

    if (attributeValue === null) {
      // setMainState({
      //     ...mainData,
      //     countryId: "",
      //     cityId: "",
      //     provinceId: "",
      //     phoneCode: ""
      // });
      setMainState(e);
      setStats({
        ...states,
        data: [],
        message: "",
        status: false,
      });
    } else {
      const stats = await getState(attributeValue);
      if (stats.status) {
        setStats({
          ...states,
          ...stats,
        });
      }
      setMainState(e);

      // setMainState({
      //     ...mainData,
      //     countryId: attributeValue,
      //     // phoneCode: selectedOption.getAttribute("data-phonecode")
      // });
    }
  }

  async function onChangeState(e) {
    const selectedOption = e.target.options[e.target.selectedIndex];
    const attributeValue = selectedOption.getAttribute("data-stateid");
    if (attributeValue === null) {
      // setMainState({
      //     ...mainData,
      //     cityId: "",
      //     provinceId: "",
      // });
      setMainState(e);
      setCitites({
        ...states,
        data: [],
        message: "",
        status: false,
      });
    } else {
      const city = await getCities(attributeValue);
      console.log(city, "CCCCCCCCCCCC");
      if (city.status) {
        setCitites({
          ...citeis,
          ...city,
        });
      }
      setMainState(e);
      // setMainState({
      //     ...mainData,
      //     provinceId: attributeValue,
      // });
    }
  }

  function onChangeCity(e) {
    const selectedOption = e.target.options[e.target.selectedIndex];
    const attributeValue = selectedOption.getAttribute("data-cityid");
    if (attributeValue === null) {
      setMainState(e);
    } else {
      setMainState(e);
    }
  }

  return (
    <>
      {countryData.status && (
        <div className="relative mt-1 rounded-md sm:mt-0  w-full">
          <label htmlFor="countryId" className="block text-sm font-normal pb-[6px] text-burn-black">
            Country*
          </label>
          <select
            id="countryId"
            name="countryId"
            onChange={onChangeCountry}
            className={`rounded text-sm font-normal leading-5 p-[14px] text-gray bg-black/[1%] border border-black/[12%] w-full focus:ring-none focus:outline-none focus:ring-transparent focus:border-black/[12%]   ${touched?.countryId && Boolean(errors?.countryId)
              ? "border-red-600"
              : " border border-black/[12%]"
              }`}
          >
            <option value={""}>Select country</option>
            {countryData.data.map((d, i) => (
              <option
                data-countryid={d.id}
                data-name={d.name}
                value={d.id}
                key={i}
                data-phonecode={d.phoneCode}
                data-countrycode={d.iso2}
              >
                {d.name}
              </option>
            ))}
          </select>
          <p className="mt-2 text-red-500 text-sm">
            {touched?.countryId && Boolean(errors?.countryId)
              ? errors.countryId
              : ""}
          </p>
        </div>
      )}
      {states.status && (
        <div className="relative mt-1 rounded-md sm:mt-0 w-full">
          <label
            htmlFor="provinceId"
            className="block text-sm font-normal pb-[6px] text-burn-black"
          >
            State{params == "/B2B" && "*"}
          </label>
          <select
            id="provinceId"
            name="provinceId"
            onChange={onChangeState}
            className={`rounded text-sm font-normal leading-5 p-[14px] text-gray bg-black/[1%] border border-black/[12%] w-full focus:ring-none focus:outline-none focus:ring-transparent focus:border-black/[12%]   ${touched?.provinceId && Boolean(errors?.provinceId)
              ? "border-red-600"
              : " border border-black/[12%]"
              }`}
          >
            <option value={""}>Select state</option>
            {states.data.map((d) => (
              <option
                data-stateid={d.id}
                value={d.id}
                key={d.id}
                data-statecode={d.provinceCode}
              >
                {d.name}
              </option>
            ))}
          </select>

          <p className="mt-2 text-red-500 text-sm">
            {touched?.provinceId && Boolean(errors?.provinceId)
              ? errors.provinceId
              : ""}
          </p>
        </div>
      )}
      {citeis.status && (
        <div className="relative mt-1 rounded-md sm:mt-0 w-full">
          <label
            htmlFor="cityId"
            className="block text-sm font-normal pb-[6px] text-burn-black"
          >
            City
          </label>
          <select
            id="cityId"
            name="cityId"
            onChange={onChangeCity}
            className={`rounded text-sm font-normal leading-5 p-[14px] text-gray bg-black/[1%] border border-black/[12%] w-full focus:ring-none focus:outline-none focus:ring-transparent focus:border-black/[12%]   ${touched?.cityId && Boolean(errors?.cityId)
              ? "border-red-600"
              : " border border-black/[12%]"
              }`}
          >
            <option value={""}>Select city</option>
            {citeis.data.map((d, i) => (
              <option
                data-cityid={d.id}
                value={d.id}
                key={i}
                data-citycode={d.name}
              >
                {d.name}
              </option>
            ))}
          </select>

          <p className="mt-2 text-red-500 text-sm">
            {touched?.cityId && Boolean(errors?.cityId) ? errors.cityId : ""}
          </p>
        </div>
      )}
    </>
  );
};

export default memo(Location);
