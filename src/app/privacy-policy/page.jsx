"use client"
import { useEffect, useState } from "react";
import GlobalHeader from "../../components/Header/GlobalHeader";
import { fetchSettingInformation } from "@/utils";
import "./page.css"
import Footer from "@/components/Footer/Footer";


export default function PrivacyPolicy() {
  const [data, setData] = useState({})

  const GetApi = async () => {
    try {
      const response = await fetchSettingInformation("PRIVACYPOLICY");
      setData(response.data)
    } catch (e) { }
  };

  useEffect(() => {
    GetApi()
  }, [])

  console.log(data, "privacy data")


  return (
    <>
      {data && data == {} ? <div className="container h-screen">
        <div className="pt-16"></div><p className="flex justify-center">Loading...</p></div> : (
        <section>
          <div className="container ">
            <div className="pt-16"></div>
            <div
              dangerouslySetInnerHTML={{
                __html: data[0]?.value,
              }}
            ></div>
          </div>
        </section>
      )}
      {data &&  data[0] && <Footer />}
    </>
  );
}
