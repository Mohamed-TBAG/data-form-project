import { Link, useNavigate } from "react-router-dom";
import { landing, Logout } from "./project.js";
import { useEffect, useState } from "react";
import axios from "axios";
const Navbar = () => {
  const navigate = useNavigate();
  const logout_now = () => {
    Logout();
    navigate("/login", { state: { message: "ام تسجيل الخروج" } });
    window.location.href = "/login";
  };
  const [logged, setlogged] = useState(false);
  // check if not auth
  useEffect(() => {
    const checkProfile = async () => {
      let landing_response = await landing();
      if (landing_response[0] === 200) {
        setlogged(false);
      } else {
        setlogged(true);
      }
    };
    checkProfile();
  }, []);
  const [saveddata, setsaveddata] = useState(null);
  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/api/show/", {
        headers: {},
        mode: "same-origin",
        withCredentials: true,
      })
      .then((resp) => {
        setsaveddata(resp.data.info);
      })
      .catch((error) => {
        error.response;
      });
  }, []);
  let html_data = (
    <>
      <nav
        className="navbar navbar-expand-lg navbar-primary fixed-top"
        id="mainNav"
      >
        <div className="container" style={{ paddingRight: "220px" }}>
          <Link className="navbar-brand" to="/">
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarResponsive"
              aria-controls="navbarResponsive"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              Menu
              <i className="fas fa-bars ms-1"></i>
            </button>
            <img src="https://ntu.edu.iq/wp-content/uploads/2024/01/cropped-NTU_Logo_Browser_Icon_Scaled-min.png#136394"></img>
            <br />
          </Link>
          <div className="d-flex flex-column costume-text4">
            <span>وزارة التعليم العالي والبحث العلمي</span>
            <span>جهاز الإشراف والتقويم العلمي</span>
            <span>قسم تقويم الأداء المؤسسي</span>
          </div>
          <div className="collapse navbar-collapse me-0" id="navbarResponsive">
            <ul className="navbar-nav text-uppercase ms-auto me-0 py-0 py-lg-0">
              <li className="nav-item">
                <div className="container">
                  <Link className="nav-link btn btn-info mt-3" to="/">
                    الرئيسية
                  </Link>
                </div>
              </li>
              <li className="nav-item">
                <div className="container">
                  {!logged ? (
                    <Link
                      className="nav-link btn btn-info mt-3"
                      id="nav-link"
                      to="/login"
                    >
                      تسجيل الدخول
                    </Link>
                  ) : (
                    <Link
                      className="nav-link btn btn-info mt-3"
                      id="nav-link"
                      onClick={() => logout_now()}
                    >
                      تسجيل الخروج
                    </Link>
                  )}
                  {saveddata?.user ? (
                    <div className="mt-2 bg-success rounded">
                      {saveddata.user}
                    </div>
                  ) : (
                    <></>
                  )}
                </div>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
  return html_data;
};
export default Navbar;
