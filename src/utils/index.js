export * from "./api/api.js";
export * from "./skeleton/skeleton.js";

export const FETCHREVALIDATE = 0;

// https://services.agriexpo.africa

const API_PREFFIX = "";
// const API_PREFFIX = "/api/";
const UPLOAD_PRIFFIX = "/uploads/";

// const LOCALHOST = "http://localhost:3000/";
const LOCALHOST = process.env.NEXT_PUBLIC_BACKEND_URL
// const LOCALHOST = "https://services.agriexpo.africa";
const PORT = 3001;

// const PRODUCTIONHOST = "https://services.agriexpo.africa"
const PRODUCTIONHOST = process.env.NEXT_PUBLIC_BACKEND_URL

// const PRODUCTIONHOST = "https://services.agriexpo.africa"

export const RouteSelect = {
  home: {
    root: "/",
  },
  visitor: {
    page: "/visit",
    register: "/Visitor-Registration",
  },
  exhibitors: {
    page: "/exhibit",
    register: "/Exhibitor-Registration",
  },
  expo: {
    page: "/expo",
  },
  newsPr: {
    page: "/news",
  },
  about: {
    page: "/about-us",
  },
  tnc: {
    page: "/terms-condition",
  },
  privacyPolicy: {
    page: "/privacy-policy",
  },
  faqs: {
    page: "/faqs",
  },
  strategicPartners: {
    page: "/strategic-partners",
  },
  contactUs: {
    page: "/contact-us",
  },
  B2B: {
    page: "/B2B",
  },
  seminar: {
    page: "/seminar",
  },
  gallery: {
    page: "/gallery",
  },
  exhibitorList: {
    page: "/exhibitorList",
  },
  partnerPortal: {
    page: "/partnerPortal",
  },
  partnerEvent: {
    page: "/partnerEvent",
  },
};

export const API = function (apiPreffix = "yes") {
  return `${
    process.env.NODE_ENV === "development" ? `${LOCALHOST}` : PRODUCTIONHOST
  }${apiPreffix === "yes" ? API_PREFFIX : ""}`;
};

export const PROJECTNAME = "Agri Africa";
export const PAGEBLOG = PROJECTNAME + " | Blog";
export const PAGEHOME = PROJECTNAME + " | Home";
export const PAGEABOUTUS = PROJECTNAME + " | About Us";
export const PAGEAEXHIBITORS = PROJECTNAME + " | Exhibitors";
export const PAGEATHEEXPO = PROJECTNAME + " | The Expo";
export const PAGEVISITORS = PROJECTNAME + " | Visitors";
export const PAGEMEDIA = PROJECTNAME + " | News & PR";
export const PAGECONTACTUS = PROJECTNAME + " | Contact Us";
export const PAGEB2B = PROJECTNAME + " | B2B Meeting";
export const PAGESEMINAR = PROJECTNAME + " | Seminar ";
export const PAGEGALLERY = PROJECTNAME + " | Gallery ";
export const PAGEEVENT = PROJECTNAME + " | Event ";


export const getWebController = function (controller, params = {}) {
  const WEB = "web/";

  const Urlparams = new URLSearchParams(params).toString();

  let queryString = Urlparams === "" ? "" : "?" + Urlparams;

  return API() + WEB + controller + queryString;
};



export const getAPIController = function (controller) {
  return API() + controller;
};

export const getUploadUri = function (file) {
  return API("no") + UPLOAD_PRIFFIX + file;
};

export const downloadPDF = function (blob) {
  const url = window.URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "badge.pdf";
  a.style.display = "none";

  document.body.appendChild(a);

  a.click();

  window.URL.revokeObjectURL(url);
  return;
};

export const generateMetaTitle = function (title = "") {
  return PROJECTNAME + " | " + title;
};

export const removeTags = function (str) {
  if (str === null || str === "") return false;
  else str = str.toString();
  return str.replace(/(<([^>]+)>)/gi, "");
};

export const downloadableTag = function (path, name) {
  const a = document.createElement("a");
  a.setAttribute("href", path);
  a.setAttribute("target", "_blank");
  a.setAttribute("download", name);
  a.click();
  // a.target = '_blank'
  // a.download = true
  return;
};

export const downloadableTag2 = function (path, name) {
  const a = document.createElement("a");
  a.setAttribute("href", path);
  a.setAttribute("target", "_blank");
  a.setAttribute("download", name);
  a.click();
  // a.target = '_blank'
  // a.download = true
  return;
};

export const BLOG_SLICE_CONTENT = 200;

export const companySize = ["0 - 5", "6 - 20", "21 - 100", "100+"];

// export const representativeTitle = [
//   "Mr.",
//   "Mrs.",
//   "Miss.",
//   "Ms.",
//   "Dr.",
//   "Other",
// ];

export const representativeTitle = [
  "Male",
  "Female",
  "Other",
];

export function formatDate(inputDate) {
  const date = new Date(inputDate);
  const day = date.getDate();
  const month = date.toLocaleString("default", { month: "short" });
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
}

export function formatTime(dateTimeString) {
  const dateTime = new Date(dateTimeString);

  const options = {
    hour: "numeric",
    minute: "numeric",
    hour12: true,
  };

  const formattedTime = dateTime.toLocaleString(undefined, options);
  return formattedTime;
}
