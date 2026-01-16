import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { landing } from "./project.js";
import { useFormData } from "./FormContext.jsx";
import { FaFileUpload, FaArrowRight } from "react-icons/fa";
const Form4 = () => {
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
    navigate("/form5");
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
                المحور الرابع : مواطن القوة المذكورة حصرا ضمن دليل الاستمارة
                (تملى من قبل المسؤول المباشر) بعد ان تقدم الوثائق من قبل صاحب
                العالقة المشمول بالتقييم
              </h2>
            </div>
            <div className="row justify-content-center">
              <div className="col-md-10">
                <table className="table table-striped table-hover">
                  <thead>
                    <tr>
                      <th scope="col">ت</th>
                      <th scope="col">مواطن القوة العلمية</th>
                      <th scope="col">الدرجة المعطاة</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">1</th>
                      <td>
                        براءات الاختراع و الجوائز (اي جائزة تم منحها ومطابقة في
                        بياناتها لمتطلبات النظام3 الالكتروني)في عام التقييم حصرا
                      </td>
                      <td>
                        <div className="input-group">
                          <input
                            name="t41"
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
                        امتالك التدريسي لمعامل هيرشindex -h على صفحته في
                        Scopus(الحد األدنى لمعامل هيرش هو واحد){" "}
                      </td>
                      <td>
                        <div className="input-group">
                          <input
                            name="t42"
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
                      <td>مسؤول وحدة تمكين المرأة وجميع العاملين معهم</td>
                      <td>
                        <div className="input-group">
                          <input
                            name="t43"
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
                        تطوير منظومة الكترونية الدارة احد البرامج على مستوى
                        الجامعة او الوزارة
                      </td>
                      <td>
                        <div className="input-group">
                          <input
                            name="t44"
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
                      <td>مسؤولي الشعب والوحدات الارشادية واعضاء الارتباط</td>
                      <td>
                        <div className="input-group">
                          <input
                            name="t45"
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
                      <td>المقوم الوطني</td>
                      <td>
                        <div className="input-group">
                          <input
                            name="t46"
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
                      <th scope="row">7</th>
                      <td>
                        مدراء اقسام ضمان الجودة والاداء الجامعي وجميع العاملين
                        معهم كمسؤولي شعب واعضاء 5 ارتباط
                      </td>
                      <td>
                        <div className="input-group">
                          <input
                            name="t47"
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
                      <th scope="row">8</th>
                      <td>
                        <div className="row">
                          المدرب المعتمد في طرائق التدريس من قبل وزارة التعليم
                          العالي والبحث العلمي مشروطة بـ -1 ان تكون التغذية
                          الراجعة عن
                        </div>
                        <div className="row">
                          مستوى األداء لذلك المدرب في التدريب إيجابية بمستوى
                          متمكن بالتنسيق مع دائرة الدراسات ،
                        </div>
                        <div className="row">
                          -2 ان يلتزم المدربون المعتمدون من وزارة التعليم العالي
                          والبحث العلمي للتدريب في دورة طرائق التدريس
                        </div>
                        <div className="row">
                          بالتكليف الوزاري بالتدريب ضمن الدورة على وفق الجدول
                          والموقع والمدربين والمتدربين على حسب الترشيح الوارد من
                          الجامعات وبما تحدده الوزارة
                        </div>
                      </td>
                      <td>
                        <div className="input-group">
                          <input
                            name="t48"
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
                      <th scope="row">9</th>
                      <td>
                        اعضاء فريق المقيم الوطني لالعتماد البرامجي او الاعتماد
                        المؤسسي
                      </td>
                      <td>
                        <div className="input-group">
                          <input
                            name="t49"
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

export default Form4;
