import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { landing } from "./project.js";
import { useFormData } from "./FormContext.jsx";
import { FaFileUpload, FaArrowRight } from "react-icons/fa";
const Form2 = () => {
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
    const formData = new FormData(formRef.current);
    const values = {};
    for (let [key, value] of formData.entries()) {
      values[key] = value;
    }
    updateFormData(values);
    navigate("/form3");
  };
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
        <div className="container-fluid justify-content-center">
          <form ref={formRef} onSubmit={handleGetValues}>
            <div className="row justify-content-center">
              <h2 className="text-center mb-4 col-md-8 costume-text">
                المحور الثاني: النشاط العلمي والبحثي40 % يملئ من قبل اللجنة
                العلمية بعد ان تقدم الوثائق من قبل صاحب العالقة المشمول بالتقييم
              </h2>
            </div>
            <div className="row justify-content-center">
              <div className="col-md-10">
                <table className="table table-striped table-hover">
                  <thead className="thead-dark">
                    <tr>
                      <th scope="col">ت</th>
                      <th scope="col">الفقرات</th>
                      <th scope="col">الدرجة القصوى</th>
                      <th scope="col">الدرجة المعطاة</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">1</th>
                      <td>البحوث العلمية والكتب</td>
                      <td>30</td>
                      <td>
                        <div className="input-group">
                          <input
                            name="t21"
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
                      <td>الاشراف على الطلبة والتقويم العلمي</td>
                      <td>20</td>
                      <td>
                        <div className="input-group">
                          <input
                            name="t22"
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
                        المشاركة في المؤتمرات العلمية أو الندوات او ورش العمل او
                        الدورات التدريبية
                      </td>
                      <td>20</td>
                      <td>
                        <div className="input-group">
                          <input
                            name="t23"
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
                        المساهمة في خدمة المؤسسات العلمية او الوزارات االخرى او
                        المجتمع
                      </td>
                      <td>10</td>
                      <td>
                        <div className="input-group">
                          <input
                            name="t24"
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
                      <td>المشاركة في التعليم المستمر والسمنار</td>
                      <td>10</td>
                      <td>
                        <div className="input-group">
                          <input
                            name="t25"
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
                        المشاركة في الزيارات الميدانية والحقلية او اجراء
                        اختبارات او تحليالت معملية او مختبرية 10 وغيرها
                      </td>
                      <td>10</td>
                      <td>
                        <div className="input-group">
                          <input
                            name="t26"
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

export default Form2;
