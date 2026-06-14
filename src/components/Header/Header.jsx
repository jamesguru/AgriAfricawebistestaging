"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
const Header = () => {
  const routeName = usePathname();
  return (
    <header>
      <div className="md:bg-[#17260E]   py-2.5 z-50  hidden md:block relative">
        <div className="container text-white sm:flex gap-4 items-center justify-between">
          {routeName != "/" ? null : (
            <span className="hidden sm:inline-block italic text-size-15">
              Agri-Africa: Cultivating Success in Africa
            </span>
          )}
          <div className="text-xs flex gap-2.5 items-stretch justify-center font-bold ml-auto">
            <Link
            href=""
              onClick={() => {
                const url = "https://agriexpo.africa/partnerPortal";
                window.open(url, "_blank", "noopener,noreferrer");
              }}
              className="bg-[#F99E1D] flex gap-2.5 items-center py-1.5 px-[30px] whitespace-nowrap rounded uppercase"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M8 2L7.92943 2H7.9294C6.57529 1.99997 5.45869 1.99994 4.57494 2.11876C3.64711 2.2435 2.82769 2.51547 2.17158 3.17158C1.51547 3.82769 1.2435 4.64711 1.11876 5.57494C0.999939 6.45869 0.999967 7.57529 1 8.92939V8.92943L1 9V11L1 11.0706V11.0706C0.999967 12.4247 0.999939 13.5413 1.11876 14.4251C1.2435 15.3529 1.51547 16.1723 2.17158 16.8284C2.82769 17.4845 3.64711 17.7565 4.57494 17.8813C5.4587 18.0001 6.57531 18 7.92943 18L8 18H11V20H9C8.44772 20 8 20.4477 8 21C8 21.5523 8.44772 22 9 22H12H15C15.5523 22 16 21.5523 16 21C16 20.4477 15.5523 20 15 20H13V18H16L16.0706 18C17.4247 18 18.5413 18.0001 19.4251 17.8813C20.3529 17.7565 21.1723 17.4845 21.8284 16.8284C22.4845 16.1723 22.7565 15.3529 22.8813 14.4251C23.0001 13.5413 23 12.4247 23 11.0706V11.0705V11V9V8.92946V8.92944C23 7.57531 23.0001 6.4587 22.8813 5.57494C22.7565 4.64711 22.4845 3.82769 21.8284 3.17158C21.1723 2.51547 20.3529 2.2435 19.4251 2.11876C18.5413 1.99994 17.4247 1.99997 16.0706 2H16.0706L16 2H8ZM12 16H16C17.4425 16 18.4238 15.9979 19.1586 15.8991C19.8646 15.8042 20.1916 15.6368 20.4142 15.4142C20.6368 15.1916 20.8042 14.8646 20.8991 14.1586C20.9979 13.4238 21 12.4425 21 11V9C21 7.55752 20.9979 6.57626 20.8991 5.84144C20.8042 5.13538 20.6368 4.80836 20.4142 4.58579C20.1916 4.36322 19.8646 4.19585 19.1586 4.10092C18.4238 4.00213 17.4425 4 16 4H8C6.55752 4 5.57626 4.00213 4.84144 4.10092C4.13538 4.19585 3.80836 4.36322 3.58579 4.58579C3.36322 4.80836 3.19585 5.13538 3.10092 5.84144C3.00213 6.57626 3 7.55752 3 9V11C3 12.4425 3.00213 13.4238 3.10092 14.1586C3.19585 14.8646 3.36322 15.1916 3.58579 15.4142C3.80836 15.6368 4.13538 15.8042 4.84144 15.8991C5.57626 15.9979 6.55752 16 8 16H12Z"
                  fill="white"
                />
              </svg>
              Partner Portal
            </Link>
            <Link
              href="/contact-us"
              className="bg-[#0D67B2] py-1.5 px-[30px] whitespace-nowrap rounded uppercase grid place-content-center"
            >
              Contact us
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
