"use client";
import "./globals.css";
import dynamic from "next/dynamic";
import MetaPixel from "@/components/MetaPixel";

import { Open_Sans } from "next/font/google";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import HeaderMenu from "@/components/Header/HeaderMenu";
// const HeaderMenu = dynamic(() => import("@/components/Header/HeaderMenu"), {
//   loading: () => <p>Loading component...</p>,
//   ssr : false,
//   suspense: true,
//   onError: (err) => console.error("Error loading component:", err),
// });
import Footer from "@/components/Footer/Footer";
// const Footer = dynamic(() => import("@/components/Footer/Footer"), {
//   loading: () => <p>Loading component...</p>,
//   ssr : false,
//   suspense: true,
//   onError: (err) => console.error("Error loading component:", err),
// });
import Header from "@/components/Header/Header";
// const Header = dynamic(() => import("@/components/Header/Header"), {
//   loading: () => <p>Loading component...</p>,
//   ssr : false,
//   suspense: true,
//   onError: (err) => console.error("Error loading component:", err),
// });

// import { StrategicPartnersWrapper } from "./components/global/HomePageWrapper";
// const StrategicPartnersWrapper = dynamic(
//   () => import("./components/global/HomePageWrapper"),
//   {
//     loading: () => <p>Loading component...</p>,
//     suspense: true,
//   ssr : false,
//     onError: (err) => console.error("Error loading component:", err),
//   }
// );
import { StrategicPartnersWrapper } from "./components/global/HomePageWrapper";

const openSans = Open_Sans({ subsets: ["latin"] });

// export const metadata = {
//   title: PROJECTNAME,
//   description: PROJECTNAME,
// };

export default function RootLayout({ children }) {
  const navigate = usePathname();

  // if (module.hot) {
  //   module.hot.accept();
  // }

  // window.addEventListener('unhandledrejection', (event) => {
  //   if (event.reason && event.reason.message.includes('Loading chunk')) {
  //     window.location.reload();
  //   }
  // });

  return (
    <html lang="en" suppressHydrationWarning={true}>
      <Suspense fallback={<p>Loading...</p>}>
        <body className={openSans.className}>
          <MetaPixel />
          {navigate === "/partnerPortal" ||
            navigate == "/terms-condition" ||
            navigate == "/privacy-policy" ? (
            <>
              <main className="scroll-smooth">{children}</main>
              {navigate == "/terms-condition" || navigate == "/privacy-policy"}
            </>
          ) : (
            <>
              <Header />
              <HeaderMenu />
              <main className="scroll-smooth">{children}</main>
              <StrategicPartnersWrapper />
              <Footer />
            </>
          )}
        </body>
      </Suspense>
    </html>
  );
}
