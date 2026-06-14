import { getAPIController, getWebController } from "..";

const APPLICATION_JSON = "application/json";

export async function getStrategicParters() {
  let prepareResponse = {
    status: false,
    data: [],
    message: "Processing ...",
  };

  try {
    const response = await fetch(getWebController("strategic-partner"));
    const body = await response.json();
    prepareResponse = { ...body };
  } catch (e) {
    prepareResponse.message = "something went wrong";
  }
  return prepareResponse;
}

export async function getInterest() {
  let prepareResponse = {
    status: false,
    data: [],
    message: "Processing ...",
  };

  try {
    const response = await fetch(getWebController("company/category"));
    const body = await response.json();
    prepareResponse = { ...body };
  } catch (e) {
    prepareResponse.message = "something went wrong";
  }
  return prepareResponse;
}

export async function getCountries() {
  const URI = getAPIController("countries");
  let data = {
    status: false,
    data: [],
    message: "Fetching Information ... !",
  };
  try {
    const response = await fetch(URI);
    data = await response.json();
    if (!data.status) throw "Data Not Found";
  } catch (err) {
    data = {
      status: false,
      message: err.message,
      data: [],
    };
  }
  return data;
}

export async function getExhibitos() {
  const URI = getWebController("exhibitor");
  let data = {
    status: false,
    data: [],
    message: "Fetching Information ... !",
  };
  try {
    const response = await fetch(URI);
    data = await response.json();
    if (!data.status) throw "Data Not Found";
  } catch (err) {
    data = {
      status: false,
      message: err.message,
      data: [],
    };
  }
  return data;
}

export async function getTimeSlot() {
  const URI = getWebController("b2b-meeting");
  let data = {
    status: false,
    data: [],
    message: "Fetching Information ... !",
  };
  try {
    const response = await fetch(URI);
    data = await response.json();
    if (!data.status) throw "Data Not Found";
  } catch (err) {
    data = {
      status: false,
      message: err.message,
      data: [],
    };
  }
  return data;
}

export async function getState(country) {
  const URI = getAPIController("provinces") + `/${country}`;
  let data = {
    status: false,
    data: [],
    message: "Fetching Information ... !",
  };
  try {
    const response = await fetch(URI);
    data = await response.json();
    if (!data.status) throw "Data Not Found";
  } catch (err) {
    data = {
      status: false,
      message: err.message,
      data: [],
    };
  }
  return data;
}

export async function getCities(state) {
  const URI = getAPIController("cities") + `/${state}`;
  let data = {
    status: false,
    data: [],
    message: "Fetching Information ... !",
  };
  try {
    const response = await fetch(URI);
    data = await response.json();
    if (!data.status) throw "Data Not Found";
  } catch (err) {
    data = {
      status: false,
      message: err.message,
      data: [],
    };
  }
  return data;
}

export async function saveVisitors(data) {
  const URI = getWebController("visitor");
  const header = new Headers();
  header.append("Content-Type", APPLICATION_JSON);

  try {
    const response = await fetch(URI, {
      method: "POST",
      headers: header,
      body: JSON.stringify(data),
    });
    const responseData = await response.json();
    return responseData;
  } catch (e) {
    throw {
      status: false,
    };
  }
  // const response = await fetch()
}

export async function EmailValidate(data) {
  const URI = getWebController(`email/${data}`);
  const header = new Headers();
  header.append("Content-Type", APPLICATION_JSON);

  try {
    const response = await fetch(URI, {
      method: "GET",
    });
    const responseData = await response.json();
    return responseData;
  } catch (e) {
    throw {
      status: false,
    };
  }
  // const response = await fetch()
}

export async function saveExhibitor(data) {
  // console.log(data);
  const URI = getWebController("exhibitor");

  try {
    const response = await fetch(URI, {
      method: "POST",
      body: data,
      redirect: "follow",
      // headers: {
      //   // Accept: "application/json, application/xml, text/plain, text/html, *.*",
      //   "Content-Type": "multipart/form-data",
      // },
    });
    const responseData = await response.json();
    // console.log(responseData, "responsedata");
    return responseData;
  } catch (e) {
    throw {
      status: false,
    };
  }

  // const response = await fetch()
}

export async function contactUs(data) {
  // console.log(data);
  const URI = getWebController("contact-us");
  const header = new Headers();
  header.append("Content-Type", APPLICATION_JSON);

  try {
    const response = await fetch(URI, {
      method: "POST",
      headers: header,
      body: JSON.stringify(data),
      // headers: {
      //   // Accept: "application/json, application/xml, text/plain, text/html, *.*",
      //   "Content-Type": "multipart/form-data",
      // },
    });
    const responseData = await response.json();
    // console.log(responseData, "responsedata");
    return responseData;
  } catch (e) {
    throw {
      status: false,
    };
  }
}

export async function b2bMeeting(data) {
  // console.log(data);
  const URI = getWebController("b2b-meeting");
  const header = new Headers();
  header.append("Content-Type", APPLICATION_JSON);

  try {
    const response = await fetch(URI, {
      method: "POST",
      headers: header,
      body: JSON.stringify(data),
      // headers: {
      //   // Accept: "application/json, application/xml, text/plain, text/html, *.*",
      //   "Content-Type": "multipart/form-data",
      // },
    });
    const responseData = await response.json();
    // console.log(responseData, "responsedata");
    return responseData;
  } catch (e) {
    throw {
      status: false,
    };
  }

  // const response = await fetch()
}

export async function partnerEventApi(data) {
  // console.log(data);
  const URI = getWebController("partner");
  const header = new Headers();
  header.append("Content-Type", APPLICATION_JSON);

  try {
    const response = await fetch(URI, {
      method: "POST",
      headers: header,
      body: JSON.stringify(data),
      // headers: {
      //   // Accept: "application/json, application/xml, text/plain, text/html, *.*",
      //   "Content-Type": "multipart/form-data",
      // },
    });
    const responseData = await response.json();
    // console.log(responseData, "responsedata");
    return responseData;
  } catch (e) {
    throw {
      status: false,
    };
  }

  // const response = await fetch()
}

export async function SeminarReg(data) {
  const URI = getWebController("seminar");
  const header = new Headers();
  header.append("Content-Type", APPLICATION_JSON);

  try {
    const response = await fetch(URI, {
      method: "POST",
      headers: header,
      body: JSON.stringify(data),
      // headers: {
      //   // Accept: "application/json, application/xml, text/plain, text/html, *.*",
      //   "Content-Type": "multipart/form-data",
      // },
    });
    const responseData = await response.json();
    return responseData;
  } catch (e) {
    throw {
      status: false,
    };
  }

  // const response = await fetch()
}

export async function getPosts({ type, limit, page, showIn }) {
  try {
    const response = await fetch(
      getWebController("page-content", {
        type: type.toUpperCase(),
        per_page: limit,
        showIn: showIn,
        page: page === undefined ? 1 : page,
      })
    );
    const body = await response.json();
    return body;
  } catch (e) {
    throw {
      status: false,
    };
  }
}

export async function getGallery({ limit, page }) {
  try {
    const response = await fetch(
      getWebController("gallery", {
        per_page: limit,
        page: page === undefined ? 1 : page,
      })
    );
    const body = await response.json();
    return body;
  } catch (e) {
    throw {
      status: false,
    };
  }
}

export async function getIndividualPost({ slug }) {
  try {
    const response = await fetch(getWebController(`page-content/${slug}`), {
      next: {
        revalidate: 0,
      },
    });
    const body = await response.json();
    return body;
  } catch (e) {
    throw {
      status: false,
    };
  }
}

export async function getIndividualSeminar({ code }) {
  try {
    const response = await fetch(getWebController(`seminar/${code}`), {
      next: {
        revalidate: 0,
      },
    });
    const body = await response.json();
    return body;
  } catch (e) {
    throw {
      status: false,
    };
  }
}

export async function getIndividualExhibitor({ id }) {
  try {
    const response = await fetch(getWebController(`external-exhibitor/${id}`), {
      next: {
        revalidate: 0,
      },
    });
    const body = await response.json();
    return body;
  } catch (e) {
    throw {
      status: false,
    };
  }
}

export async function getFAQS() {
  try {
    const response = await fetch(getWebController("faq"), {
      next: {
        revalidate: 0,
      },
    });
    const body = await response.json();
    return body;
  } catch (e) {
    throw {
      status: false,
    };
  }
}

export async function createSubscriberUsers(postData) {
  const header = new Headers();
  header.append("Content-Type", APPLICATION_JSON);
  try {
    const response = await fetch(getWebController("subscribe-user"), {
      method: "POST",
      body: JSON.stringify(postData),
      headers: header,
    });
    const data = await response.json();
    return data;
  } catch (e) {
    throw {
      status: false,
    };
  }
}

export async function createDownloadBroucher(postData) {
  const header = new Headers();
  header.append("Content-Type", APPLICATION_JSON);
  try {
    const response = await fetch(getWebController("subscribe-user"), {
      method: "POST",
      body: JSON.stringify(postData),
      headers: header,
    });
    const data = await response.json();
    return data;
  } catch (e) {
    throw {
      status: false,
    };
  }
}

export async function fetchSettingInformation(key) {
  if (key === undefined || key === "") throw "Key is required";
  try {
    const response = await fetch(getWebController(`setting/${key}`));
    const data = await response.json();
    return data;
  } catch (e) {
    throw {
      status: false,
    };
  }
}

export async function getPageContent(key = "") {
  if (key === undefined || key === "") throw "Key is required";
  try {
    const response = await fetch(getWebController(`about-us/${key}`));
    const data = await response.json();
    return data;
  } catch (e) {
    throw {
      status: false,
    };
  }
}

export async function fetchSeminarList() {
  try {
    const response = await fetch(getWebController("seminar"));
    const data = await response.json();
    return data;
  } catch (e) {
    throw {
      status: false,
    };
  }
}

export async function fetchExhibitorList(parmas) {
  try {
    const response = await fetch(
      getWebController("external-exhibitor", {
        per_page: 6,
        ...parmas,
      })
    );
    const data = await response.json();
    return data;
  } catch (e) {
    throw {
      status: false,
    };
  }
}
export async function conferencePrograme(parmas) {
  try {
    const response = await fetch(
      getWebController("exhibition-conference-program", {})
    );
    const data = await response.json();
    return data;
  } catch (e) {
    throw {
      status: false,
    };
  }
}

export async function getFloorplanPdf() {
  let prepareResponse = {
    status: false,
    data: [],
    message: "Processing ...",
  };

  try {
    const response = await fetch(getWebController("floorplan/pdf"));
    const body = await response.json();
    prepareResponse = { ...body };
  } catch (e) {
    prepareResponse.message = "something went wrong";
  }
  return prepareResponse;
}
export async function getFloorplanImg() {
  let prepareResponse = {
    status: false,
    data: [],
    message: "Processing ...",
  };

  try {
    const response = await fetch(getWebController("floorplan/img"));
    const body = await response.json();
    prepareResponse = { ...body };
  } catch (e) {
    prepareResponse.message = "something went wrong";
  }
  return prepareResponse;
}

export async function getBoothCarouselList() {
  let prepareResponse = {
    status: false,
    data: [],
    message: "Processing ...",
  };

  try {
    const response = await fetch(getWebController("booth-carousel"));
    const body = await response.json();
    prepareResponse = { ...body };
  } catch (e) {
    prepareResponse.message = "something went wrong";
  }
  return prepareResponse;
}
