import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { landing, SaveToDatabase, Logout } from "./project.js";
import { useFormData } from "./FormContext.jsx";
import { FaSave } from "react-icons/fa";
const Form6 = () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  let { formData } = useFormData();
  const [messagee, setmessagee] = useState(null);
  const navigate = useNavigate();
  const [csrf, setcsrf] = useState(null);
  let errorMessage = "";
  useEffect(() => {
    const checkProfile = async () => {
      let landing_response = await landing();
      if (landing_response[0] === 200) {
        navigate("/login", { state: { message: `يجب تسجيل الدخول اولا` } });
        window.location.href = "/login";
      } else {
        setcsrf(landing_response[1]);
      }
    };
    checkProfile();
  }, [navigate]);
  const savedata = () => {
    errorMessage = "";
    SaveToDatabase(formData, csrf).then(async (res) => {
      for (const [key, value] of Object.entries(res.data)) {
        errorMessage += `${key}: ${value} `;
      }
      setmessagee(`${errorMessage}`);
      await sleep(5000).then(() => {
        Logout();
        navigate("/login", { state: { message: "تم حفظ بياناتك بنجاح" } });
        window.location.href = "/login";
      });
    });
  };
  return (
    <>
      <br />
      <br />
      <br />
      <br />
      <br />
      <section className="page-section  py-5" id="userfoem">
        <div className="container">
          <div className="text-center">
            <h2 className="section-heading text-uppercase">
              <div className="container">
                <div className="masthead-heading display-4 costume-text">
                  استمارة تقييم أعضاء الهيئة التدريسية
                </div>
                <div className="masthead-subheading h3 costume-text">
                  للعام الدراسي 2024-2025
                </div>
              </div>
            </h2>
            <br />
            <h3 className="section-subheading costume-text2">
              ملاحظة: يرجى مراجعة دليل الاستمارة للاطلاع على كيفية ملئها
            </h3>
            <h2 className="text-center mb-2 costume-text1 col justify-content-center overflow-hidden">
              {messagee && (
                <div className="alert alert-info text-bg-success overflow-hidden">
                  {messagee}
                </div>
              )}
            </h2>
            <br />
          </div>
        </div>
        <div className="container-fluid justify-content-center">
          <div className="row container-fluid justify-content-center">
            <h2 className="costume-text">هل تريد الحفظ؟</h2>
          </div>

          <div className="text-center mt-4">
            <button
              type="button"
              onClick={() => {
                savedata();
              }}
              className="btn btn-info btn-xl"
            >
              <FaSave className="me-2" />
              حفظ
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
export default Form6;
