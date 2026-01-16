import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { landing } from "./project";
const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const message = location.state?.message;
  const [responseMessage, setResponseMessage] = useState("");

  useEffect(() => {
    const checkProfile = async () => {
      let landing_response = await landing();
      if (landing_response[0] === 208) {
        navigate("/", { state: { message: "لقد قمت بتسجيل الدخول مسبقا" } });
        window.location.href = "/";
      }
    };
    checkProfile();
  }, [navigate]);
  const makeauth = async (event) => {
    event.preventDefault();
    const username = document.getElementById("userName").value;
    const password = document.getElementById("pwd").value;
    let errorMessage = "";
    try {
      let landing_response = await landing();
      if (landing_response[0] === 200) {
        const response = await fetch("http://127.0.0.1:8000/api/auth/login/", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ username, password }),
        });
        const data = await response.json();
        if (!data.error) {
          navigate("/", { state: { message: "تم تسجيل الدخول" } });
          window.location.href = "/";
        } else {
          for (const [key, value] of Object.entries(data)) {
            errorMessage += `${key}: ${value} `;
          }
          setResponseMessage(`${errorMessage}`);
        }
      } else {
        navigate("/", { state: { message: "لقد قمت بتسجيل الدخول مسبقا" } });
        window.location.href = "/";
      }
    } catch (error) {
      for (const [key, value] of Object.entries(error)) {
        errorMessage += `${key}: ${value} `;
      }
      setResponseMessage(`${errorMessage}`);
    }
  };
  return (
    <>
      <br />
      <br />
      <br />
      <br />
      <br />
      <style>
        {`
    body {
      background: linear-gradient(to top, #756592, #C58190, #8A708B, #275495) !important;
    }
  `}
      </style>

      <section className="loginbody">
        <div className="container py-5 h-100 bored">
          <div className="row d-flex justify-content-center align-items-center h-100 bored">
            <div className="col-xl-10 bored">
              <div className="row g-0">
                <div className="col">
                  <div className="card-body p-md-5 mx-md-4">
                    <div className="login-container">
                      <div className="login-form">
                        <form id="loginform" onSubmit={makeauth}>
                          {message && (
                            <div className="alert alert-success mb-3 mt-3">
                              {message}
                            </div>
                          )}
                          <div className="logo mb-5">
                            <img
                              src="https://ntu.edu.iq/wp-content/uploads/2024/01/cropped-NTU_Logo_Browser_Icon_Scaled-min.png#136394"
                              alt=""
                            />
                          </div>
                          <h2 className="login-heading">تسجيل دخول المشرفين</h2>
                          <div className="form-group">
                            <label htmlFor="email"></label>
                            <input
                              type="text"
                              name="userName"
                              id="userName"
                              placeholder="Enter your username"
                            />
                          </div>
                          <div className="form-group">
                            <label htmlFor="password"></label>
                            <input
                              type="password"
                              name="password"
                              id="pwd"
                              placeholder="Enter your password"
                            />
                          </div>
                          <div className="form-options">
                            <div className="remember-me">
                              <input type="checkbox" id="remember-me" name="" />
                              <label htmlFor="remember-me">Remember me</label>
                            </div>
                            <a href="#" className="forgot-password">
                              Forgot Password?
                            </a>
                          </div>
                          <button type="submit" className="login-button">
                            Login
                          </button>
                          {responseMessage && (
                            <h1 className="response-message costume-text4 mt-5">
                              {responseMessage}
                            </h1>
                          )}
                        </form>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
export default Login;
