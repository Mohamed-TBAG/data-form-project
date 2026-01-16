import { useEffect } from "react";
import axios from "axios";
let csrf = "";
window.addEventListener("DOMContentLoaded", (event) => {
  event;
  var navbarShrink = function () {
    const navbarCollapsible = document.body.querySelector("#mainNav");
    if (!navbarCollapsible) {
      return;
    }
    if (window.scrollY === 0) {
      navbarCollapsible.classList.remove("navbar-shrink");
    } else {
      navbarCollapsible.classList.add("navbar-shrink");
    }
  };
  navbarShrink();
  document.addEventListener("scroll", navbarShrink);
  const navbarToggler = document.body.querySelector(".navbar-toggler");
  const responsiveNavItems = [].slice.call(
    document.querySelectorAll("#navbarResponsive .nav-link")
  );
  responsiveNavItems.map(function (responsiveNavItem) {
    responsiveNavItem.addEventListener("click", () => {
      if (window.getComputedStyle(navbarToggler).display !== "none") {
        navbarToggler.click();
      }
    });
  });
});

const Navscroll = () => {
  useEffect(() => {
    const handleScroll = () => {
      const navLinks = document.querySelectorAll(".nav-link");
      if (window.scrollY > 0) {
        navLinks.forEach((link) => link.classList.add("scrolled"));
      } else {
        navLinks.forEach((link) => link.classList.remove("scrolled"));
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
};
const landing = async () => {
  let status = 0;
  let csrf = null;
  await axios
    .get("http://127.0.0.1:8000/api/auth/landing/", {
      withCredentials: true,
    })
    .then((resp) => {
      csrf = resp.data.csrftoken;
      status = resp.status;
    })
    .catch((error) => {
      status = error.status;
    });
  return [status, csrf];
};

const SaveToDatabase = async (formData, csrfToken) => {
  let status = 0;

  await axios
    .post("http://127.0.0.1:8000/api/save/", formData, {
      headers: {
        "X-CSRFToken": csrfToken,
        "Content-Type": "multipart/form-data",
      },
      withCredentials: true,
    })
    .then((resp) => {
      status = resp;
    })
    .catch((error) => {
      status = error.response;
    });
  return status;
};

const Logout = () => {
  let status = 0;

  axios
    .get("http://127.0.0.1:8000/api/auth/logout/", {
      headers: {
        "X-CSRFToken": csrf,
        "Content-Type": "multipart/form-data",
      },
      withCredentials: true,
    })
    .then((resp) => {
      status = resp;
    })
    .catch((error) => {
      status = error.response;
    });
  return status;
};
export { Navscroll, landing, SaveToDatabase, Logout };
