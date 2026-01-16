import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { landing } from "./project.js";
import { useFormData } from "./FormContext.jsx";
import { FaFileUpload, FaQuestionCircle } from "react-icons/fa";
const Form5 = () => {
  const { updateFormData } = useFormData();
  const formRef = useRef(null);
  const navigate = useNavigate();
  useEffect(() => {
    const checkProfile = async () => {
      let landing_response = await landing();
      if (landing_response[0] === 200) {
        navigate("/login", { state: { message: `يجب تسجيل الدخول اولا` } });
        window.location.href = "/login";
      }
    };
    checkProfile();
  }, [navigate]);
  const handleGetValues = (event) => {
    event.preventDefault();
    const formData2 = new FormData(formRef.current);
    const values = {};
    for (let [key, value] of formData2.entries()) {
      values[key] = value;
    }
    updateFormData(values);
    navigate("/form6");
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
            <br />
          </div>
        </div>
        <div className="container-fluid justify-content-center">
          <form ref={formRef} onSubmit={handleGetValues}>
            <div className="row container-fluid justify-content-center">
              <h2 className="text-center mb-4 col-md-8 costume-text">
                المحور الخامس : العقوبات (خصم الدرجات ) تملى من قبل المسؤول
                المباشر
              </h2>
            </div>
            <div className="row justify-content-center">
              <div className="col-md-10">
                <table className="table table-striped table-hover">
                  <thead>
                    <tr>
                      <th scope="col">ت</th>
                      <th scope="col">الاخفاق (تخصم الدرجة حسب الاتي)</th>
                      <th scope="col">الدرجة التي تخصم</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">1</th>
                      <td>
                        <div className="col"> لفت نظر</div>
                        <div className="col">تخصم ( 3 ) درجات</div>
                      </td>
                      <td>
                        <div className="input-group">
                          <input
                            name="t51"
                            type="file"
                            className="form-control"
                          />
                          <span className="input-group-text">
                            <FaFileUpload />
                          </span>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">2</th>
                      <td>
                        <div className="col">الانذار</div>
                        <div className="col">تخصم ( 5 ) درجات</div>
                      </td>
                      <td>
                        <div className="input-group">
                          <input
                            name="t52"
                            type="file"
                            className="form-control"
                          />
                          <span className="input-group-text">
                            <FaFileUpload />
                          </span>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">3</th>
                      <td>
                        <div className="col">قطع الراتب</div>
                        <div className="col">تخصم ( 7 ) درجات</div>
                      </td>
                      <td>
                        <div className="input-group">
                          <input
                            name="t53"
                            type="file"
                            className="form-control"
                          />
                          <span className="input-group-text">
                            <FaFileUpload />
                          </span>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">4</th>
                      <td>
                        <div className="col">التوبيخ</div>
                        <div className="col">تخصم ( 11 ) درجات</div>
                      </td>
                      <td>
                        <div className="input-group">
                          <input
                            name="t54"
                            type="file"
                            className="form-control"
                          />
                          <span className="input-group-text">
                            <FaFileUpload />
                          </span>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">5</th>
                      <td>
                        <div className="col">انقاص الراتب</div>
                        <div className="col">تخصم ( 13 ) درجات</div>
                      </td>
                      <td>
                        <div className="input-group">
                          <input
                            name="t55"
                            type="file"
                            className="form-control"
                          />
                          <span className="input-group-text">
                            <FaFileUpload />
                          </span>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">6</th>
                      <td>
                        <div className="col">تنزيل الدرجة</div>
                        <div className="col">تخصم ( 15 ) درجات</div>
                      </td>
                      <td>
                        <div className="input-group">
                          <input
                            name="t56"
                            type="file"
                            className="form-control"
                          />
                          <span className="input-group-text">
                            <FaFileUpload />
                          </span>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div className="text-center mt-4">
              <button type="submit" className="btn btn-info btn-lg">
                <FaQuestionCircle className="me-2" />
                انهاء
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
};

export default Form5;
