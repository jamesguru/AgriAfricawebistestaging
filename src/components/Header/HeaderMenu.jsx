"use client";
import Link from "next/link";
import { Logo, MenuBtn, dropdown } from "../../assets/images";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const HeaderMenu = () => {
  const [menuActive, setMenuActive] = useState(false);
  const [subMenuActive, setSubMenuActive] = useState("");
  const [hashLocation, setHashLocation] = useState("");
  const url = "";
  const routeName = usePathname();

  const menus = [
    {
      title: "Home",
      href: "/",
    },
    {
      title: "About Us",
      href: "/about-us",
      submenus: [
        { title: "opportunities", href: "/about-us#opportunities" },
        { title: "innovations", href: "/about-us#innovations" },
        { title: "our-services", href: "/about-us#our-services" },
        { title: "partners", href: "/about-us#partners" },
      ],
    },
    {
      title: "2025 Africa INTERNATIONAL AGRICULTURAL EXPO",
      submenus: [
        { title: "The Expo", href: "/expo" },
        { title: "Visit", href: "/visit" },
        { title: "Exhibit", href: "/exhibit" },
        // { title: "B2B Meetings", href: "/B2B" },
        { title: "Seminars", href: "/seminar" },
      ],
    },
    {
      title: "Media",
      submenus: [
        { title: "News & PR", href: "/news" },
        { title: "Gallery", href: "/gallery" },
        // { title: "Innovations", href: "/innovations" },
      ],
    },
    {
      title: "Partner Events",
      href: "/partnerEvent",
    },
  ];
  const [openSubmenus, setOpenSubmenus] = useState([]);

  const toggleSubmenu = (menuTitle) => {
    if (openSubmenus.includes(menuTitle)) {
      setOpenSubmenus(openSubmenus.filter((title) => title !== menuTitle));
    } else {
      setOpenSubmenus([...openSubmenus, menuTitle]);
    }
  };

  const handleMenuClick = () => {
    setMenuActive((prev) => !prev);
    setSubMenuActive("");
  };
  const handleSubMenu = (identifier) => {
    // if (window.innerWidth < 768) {
    if (subMenuActive === identifier) {
      setSubMenuActive("");
    } else {
      setSubMenuActive(identifier);
    }
    // }
    // else {
    //   setSubMenuActive("");
    // }
  };
  const closeMenu = (e) => {
    if (typeof e !== "undefined") {
      const [location, fragment] = e.target.href.split("/about-us");
      const url = fragment;
      setHashLocation(url);
    }
    setMenuActive(false);
    setSubMenuActive("");
  };
  useEffect(() => {
    const handleDocumentClick = (event) => {
      if (!event.target.closest("header nav")) {
        closeMenu();
      }
    };
    document.body.addEventListener("click", handleDocumentClick);
    return () => {
      document.body.removeEventListener("click", handleDocumentClick);
    };
  }, []);

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    function gtag() {
      dataLayer.push(arguments);
    }
    gtag("js", new Date());

    gtag("config", "AW-17168731277");
    gtag("config", "G-PS7P029RLQ");
  }, [])
  return (
    <>
      <header>
        {/* Google analytics  */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-PS7P029RLQ"
        ></script>

        {/* Google Add sense Manager */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-17168731277"
        ></script>

        <div className="container bg-slate-400">
          <div className="flex justify-between pt-6 relative z-[90] items-center">
            <div>
              <Link href="/">
                <img
                  src={Logo}
                  width={184}
                  height={77}
                  priority={"true"}
                  alt="Logo of Agri Africa Website"
                />
              </Link>
            </div>
            <nav className="mt-9">
              <div
                className={`grid absolute  md:static z-[90] left-0 right-0 top-full duration-300 ease-linear overflow-hidden md:grid-rows-1 md:overflow-visible ${menuActive
                  ? "grid-rows-[1fr] delay-0"
                  : "grid-rows-[0fr] delay-300"
                  }`}
              >
                <ul className="min-h-0 uppercase flex flex-col md:flex-row lg:gap-6 gap-2 text-white font-bold bg-slate-600 md:bg-transparent">
                  {menus.map((menu, index) => (
                    <li
                      key={index}
                      className={`relative group md:hover:text-moss-50 ${routeName === menu.href ? "text-moss-50" : ""
                        }`}
                    >
                      {menu.submenus ? (
                        <>
                          <button
                            onClick={() => {
                              handleSubMenu(menu.title);
                              toggleSubmenu(menu.title);
                              if (menu.href !== undefined) {
                                window.location.href = menu.href;
                              }
                            }}
                            className={`uppercase p-2.5  text-[12px] break-all delay-300 text-start md:delay-0 md:opacity-100 flex items-center w-full justify-between ${menuActive ? "opacity-100" : "opacity-0"
                              } ${menu.submenus.some(
                                (items) =>
                                  items.href?.split("#")[0] === routeName
                              )
                                ? "text-moss-50"
                                : ""
                              }`}
                          >
                            {menu.title}
                            <span className=" lg:hidden">
                              <img
                                src={dropdown}
                                alt="Toggle submenu"
                                width={16} // Adjust the width and height according to Your icon
                                height={16}
                                className={`text-white ${openSubmenus.includes(menu.title)
                                  ? "rotate-180"
                                  : ""
                                  }`}
                              />
                            </span>
                          </button>
                          <div
                            className={`capitalize md:absolute grid overflow-hidden hower-state  duration-300 left-0 ${index === 2 ? "-right-3" : ""
                              } ${subMenuActive === menu.title
                                ? "grid-rows-[1fr]"
                                : "grid-rows-[0fr]"
                              }`}
                          >
                            <div className="min-h-0">
                              <div className="flex flex-col bg-black/90 text-white [&>*]:whitespace-nowrap font-semibold p-5">
                                {menu.submenus.map((submenu, subIndex) => (
                                  <button
                                    key={subIndex}
                                    onClick={(e) => {
                                      setMenuActive(false);
                                      setSubMenuActive("");

                                      // Ensure submenu has an href
                                      if (submenu.href) {
                                        const [location, fragment] =
                                          submenu.href.split("/about-us");
                                        setHashLocation(fragment || "");

                                        // Navigate using window.location or React Router
                                        window.location.href = submenu.href; // Replace this with `navigate(submenu.href)` if using React Router
                                      }
                                    }}
                                    className={`py-1 px-2.5 flex w-full justify-start hover:text-moss-50 ${routeName === submenu.href ||
                                      routeName + hashLocation === submenu.href
                                      ? "text-moss-50"
                                      : ""
                                      }`}
                                  >
                                    {submenu.title}
                                  </button>
                                ))}
                              </div>
                            </div>
                          </div>
                        </>
                      ) : (
                        <button
                          key={index}
                          onClick={() => {
                            if (menu.href !== undefined) {
                              window.location.href = menu.href;
                            }
                          }}
                          // href={menu.href}
                          className={`uppercase p-2.5 block text-size-15 whitespace-nowrap delay-300 md:delay-0 md:opacity-100 ${menuActive ? "opacity-100" : "opacity-0"
                            }`}
                        >
                          {menu.title}
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:hidden">
                <button onClick={handleMenuClick}>
                  <img
                    src={MenuBtn}
                    // width={46}
                    // height={46}
                    alt="menu button"
                  />
                </button>
              </div>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
};

export default HeaderMenu;
