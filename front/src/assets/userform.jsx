import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { landing } from "./project.js";
import { useFormData } from "./FormContext.jsx";
import { FaArrowRight } from "react-icons/fa";
import axios from "axios";
const Userform = () => {
  const navigate = useNavigate();
  const [saveddata, setsaveddata] = useState(null);
  const [csrfToken, setcsrfToken] = useState();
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
  }, [csrfToken]);
  const { updateFormData } = useFormData();
  const formRef = useRef(null);
  useEffect(() => {
    const checkProfile = async () => {
      let landing_response = await landing();
      if (landing_response[0] === 200) {
        navigate("/login", { state: { message: `يجب تسجيل الدخول اولا` } });
        window.location.href = "/login";
      } else {
        setcsrfToken(landing_response[1]);
      }
    };
    checkProfile();
  }, [navigate]);
  const handleGetValues = (event) => {
    event.preventDefault();
    const formData = new FormData(formRef.current);
    const values = {};
    for (let [key, value] of formData.entries()) {
      values[key] = value;
    }
    updateFormData(values);
    navigate("/form1");
  };
  useEffect(() => {
    if (saveddata && formRef.current) {
      Object.keys(saveddata).forEach((key) => {
        const input = formRef.current.elements[key];
        if (input) {
          input.value = saveddata[key];
        }
      });
    }
  }, [saveddata]);
  return (
    <>
      <br />
      <br />
      <br />
      <br />
      <br />
      <section className="page-section py-5" id="userfoem">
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
            <br />
          </div>
        </div>
        <div className="container-fluid">
          <form ref={formRef} onSubmit={handleGetValues}>
            <div className="row justify-content-center">
              <h2 className="text-center mb-4 col-md-8 costume-text">
                نموذج إدخال بيانات المستخدم
              </h2>
            </div>
            <div className="row mb-3 justify-content-center">
              <div className="col-md-2">
                <label>
                  <p className="costume-text3">الاسم الاول</p>
                  <input
                    required
                    type="text"
                    className="input text-center"
                    id="name1"
                    name="name1"
                  />
                  <div className="line-box">
                    <div className="line"></div>
                  </div>
                </label>
              </div>
              <div className="col-md-2">
                <label>
                  <p className="costume-text3">اسم الأب</p>
                  <input
                    required
                    type="text"
                    className="input text-center"
                    id="name2"
                    name="name2"
                  />
                  <div className="line-box">
                    <div className="line"></div>
                  </div>
                </label>
              </div>
              <div className="col-md-2">
                <label>
                  <p className="costume-text3">اسم الجد</p>
                  <input
                    required
                    type="text"
                    className="input text-center"
                    id="name3"
                    name="name3"
                  />
                  <div className="line-box">
                    <div className="line"></div>
                  </div>
                </label>
              </div>
              <div className="col-md-2">
                <label>
                  <p className="costume-text3">اسم أب الجد</p>
                  <input
                    required
                    type="text"
                    className="input text-center"
                    id="name4"
                    name="name4"
                  />
                  <div className="line-box">
                    <div className="line"></div>
                  </div>
                </label>
              </div>
              <div className="col-md-2">
                <label>
                  <p className="costume-text3">اللقب</p>
                  <input
                    required
                    type="text"
                    className="input text-center"
                    id="name5"
                    name="name5"
                  />
                  <div className="line-box">
                    <div className="line"></div>
                  </div>
                </label>
              </div>
            </div>
            <div className="row mb-3 justify-content-center">
              <div className="col-md-3">
                <label>
                  <p className="costume-text3">اسم الام</p>
                  <input
                    required
                    type="text"
                    className="input text-center"
                    id="mother1"
                    name="mother1"
                  />
                  <div className="line-box">
                    <div className="line"></div>
                  </div>
                </label>
              </div>
              <div className="col-md-3">
                <label>
                  <p className="costume-text3">اسم والد الام</p>
                  <input
                    required
                    type="text"
                    className="input text-center"
                    id="mother2"
                    name="mother2"
                  />
                  <div className="line-box">
                    <div className="line"></div>
                  </div>
                </label>
              </div>
              <div className="col-md-3">
                <label>
                  <p className="costume-text3">اسم جد الام</p>
                  <input
                    required
                    type="text"
                    className="input text-center"
                    id="mother3"
                    name="mother3"
                  />
                  <div className="line-box">
                    <div className="line"></div>
                  </div>
                </label>
              </div>
            </div>
            <div className="line-box myline"></div>
            <div className="row mb-3 justify-content-center">
              <div className="col-md-4">
                <label>
                  <p className="costume-text3">
                    رقم الجنسية او البطاقة الموحدة
                  </p>
                  <input
                    required
                    type="text"
                    className="input text-center"
                    id="idno"
                    name="idno"
                  />
                  <div className="line-box">
                    <div className="line"></div>
                  </div>
                </label>
              </div>
              <div className="col-md-4">
                <label>
                  <p className="costume-text3">السجل</p>
                  <input
                    required
                    type="text"
                    className="input text-center"
                    id="idindex"
                    name="idindex"
                  />
                  <div className="line-box">
                    <div className="line"></div>
                  </div>
                </label>
              </div>
              <div className="col-md-4">
                <label>
                  <p className="costume-text3">الصحيفة</p>
                  <input
                    required
                    type="text"
                    className="input text-center"
                    id="idpage"
                    name="idpage"
                  />
                  <div className="line-box">
                    <div className="line"></div>
                  </div>
                </label>
              </div>
            </div>
            <div className="row mb-3">
              <div className="col-md-2">
                <label>
                  <p className="costume-text3">يوم الاصدار</p>
                  <input
                    required
                    type="number"
                    min="1"
                    max="31"
                    className="input text-center"
                    id="idday"
                    name="idday"
                  />
                  <div className="line-box">
                    <div className="line"></div>
                  </div>
                </label>
              </div>
              <div className="col-md-2">
                <label>
                  <p className="costume-text3">شهر الاصدار</p>
                  <input
                    required
                    type="number"
                    min="1"
                    max="12"
                    className="input text-center"
                    id="idmonth"
                    name="idmonth"
                  />
                  <div className="line-box">
                    <div className="line"></div>
                  </div>
                </label>
              </div>
              <div className="col-md-4">
                <label>
                  <p className="costume-text3">سنة الاصدار</p>
                  <input
                    required
                    type="number"
                    min="1940"
                    max="2025"
                    className="input text-center"
                    id="idyear"
                    name="idyear"
                  />
                  <div className="line-box">
                    <div className="line"></div>
                  </div>
                </label>
              </div>
            </div>
            <div className="line-box myline"></div>
            <div className="row mb-3">
              <div className="col">
                <label>
                  <p className="costume-text3">القسم</p>
                  <input
                    required
                    type="text"
                    className="input text-center"
                    id="section"
                    name="section"
                  />
                  <div className="line-box">
                    <div className="line"></div>
                  </div>
                </label>
              </div>
            </div>
            <div className="line-box myline"></div>
            <div className="row mb-3">
              <div className="col-md-4">
                <label>
                  <p className="costume-text3">الشهادة</p>
                  <input
                    required
                    type="text"
                    className="input text-center"
                    id="degree"
                    name="degree"
                  />
                  <div className="line-box">
                    <div className="line"></div>
                  </div>
                </label>
              </div>
              <div className="col-md-4">
                <label>
                  <p className="costume-text3">
                    رقم وتاريخ الامر الوزاري او الجامعي
                  </p>
                  <input
                    required
                    type="text"
                    className="input text-center"
                    id="degreeno"
                    name="degreeno"
                  />
                  <div className="line-box">
                    <div className="line"></div>
                  </div>
                </label>
              </div>
              <div className="col-md-4">
                <label>
                  <p className="costume-text3">شهر منح الشهادة</p>
                  <input
                    required
                    type="number"
                    className="input text-center"
                    id="degreemonth"
                    name="degreemonth"
                  />
                  <div className="line-box">
                    <div className="line"></div>
                  </div>
                </label>
              </div>
              <div className="col-md-4">
                <label>
                  <p className="costume-text3">يوم منح الشهادة</p>
                  <input
                    required
                    type="number"
                    className="input text-center"
                    id="degreeday"
                    name="degreeday"
                  />
                  <div className="line-box">
                    <div className="line"></div>
                  </div>
                </label>
              </div>
              <div className="col-md-4">
                <label>
                  <p className="costume-text3">البلد المانح</p>
                  <input
                    required
                    type="text"
                    className="input text-center"
                    id="degreecontry"
                    name="degreecontry"
                  />
                  <div className="line-box">
                    <div className="line"></div>
                  </div>
                </label>
              </div>
              <div className="col-md-4">
                <label>
                  <p className="costume-text3">الجامعة</p>
                  <input
                    required
                    type="text"
                    className="input text-center"
                    id="university"
                    name="university"
                  />
                  <div className="line-box">
                    <div className="line"></div>
                  </div>
                </label>
              </div>
              <div className="col-md-4">
                <label>
                  <p className="costume-text3">الكلية</p>
                  <input
                    required
                    type="text"
                    className="input text-center"
                    id="collage"
                    name="collage"
                  />
                  <div className="line-box">
                    <div className="line"></div>
                  </div>
                </label>
              </div>
              <div className="col-md-4">
                <label>
                  <p className="costume-text3">القسم</p>
                  <input
                    required
                    type="text"
                    className="input text-center"
                    id="universitysection"
                    name="universitysection"
                  />
                  <div className="line-box">
                    <div className="line"></div>
                  </div>
                </label>
              </div>
            </div>
            <div className="line-box myline"></div>
            <div className="row mb-3">
              <div className="col">
                <label>
                  <p className="costume-text3">الاختصاص العام</p>
                  <input
                    required
                    type="text"
                    className="input text-center"
                    id="generalspecialization"
                    name="generalspecialization"
                  />
                  <div className="line-box">
                    <div className="line"></div>
                  </div>
                </label>
              </div>
              <div className="col">
                <label>
                  <p className="costume-text3">الاختصاص الدقيق</p>
                  <input
                    required
                    type="text"
                    className="input text-center"
                    id="specialization"
                    name="specialization"
                  />
                  <div className="line-box">
                    <div className="line"></div>
                  </div>
                </label>
              </div>
            </div>
            <div className="line-box myline"></div>
            <div className="row mb-3">
              <div className="col">
                <label>
                  <p className="costume-text3">اللقب العلمي</p>
                  <input
                    required
                    type="text"
                    className="input text-center"
                    id="academictitle"
                    name="academictitle"
                  />
                  <div className="line-box">
                    <div className="line"></div>
                  </div>
                </label>
              </div>
              <div className="col-md-4">
                <label>
                  <p className="costume-text3">الجهة المانحة</p>
                  <input
                    required
                    type="text"
                    className="input text-center"
                    id="titleprovider"
                    name="titleprovider"
                  />
                  <div className="line-box">
                    <div className="line"></div>
                  </div>
                </label>
              </div>
              <div className="col-md-4">
                <label>
                  <p className="costume-text3">السنة</p>
                  <input
                    required
                    type="text"
                    className="input text-center"
                    id="titleyear"
                    name="titleyear"
                  />
                  <div className="line-box">
                    <div className="line"></div>
                  </div>
                </label>
              </div>
              <div className="col-md-4">
                <label>
                  <p className="costume-text3">الشهر</p>
                  <input
                    required
                    type="text"
                    className="input text-center"
                    id="titlemonth"
                    name="titlemonth"
                  />
                  <div className="line-box">
                    <div className="line"></div>
                  </div>
                </label>
              </div>
              <div className="col-md-4">
                <label>
                  <p className="costume-text3">اليوم</p>
                  <input
                    required
                    type="text"
                    className="input text-center"
                    id="titleday"
                    name="titleday"
                  />
                  <div className="line-box">
                    <div className="line"></div>
                  </div>
                </label>
              </div>
            </div>
            <div className="row mb-3">
              <div className="col-md-4">
                <label>
                  <p className="costume-text3">رقم الموبايل</p>
                  <input
                    required
                    type="number"
                    className="input text-center"
                    id="phonenumber"
                    name="phonenumber"
                  />
                  <div className="line-box">
                    <div className="line"></div>
                  </div>
                </label>
              </div>
              <div className="col-md-4">
                <label>
                  <p className="costume-text3">البريد الالكتروني</p>
                  <input
                    required
                    type="email"
                    className="input text-center"
                    id="email"
                    name="email"
                  />
                  <div className="line-box">
                    <div className="line"></div>
                  </div>
                </label>
              </div>
            </div>
            <div className="text-center mt-4">
              <button type="submit" className="btn btn-primary btn-lg">
                <FaArrowRight className="me-2" />
                التالي
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
};
export default Userform;
