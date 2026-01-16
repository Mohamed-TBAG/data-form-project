import { useNavigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { landing } from "./project";
import {
  FaUserTie,
  FaChalkboardTeacher,
  FaUser,
  FaUserInjured,
} from "react-icons/fa";
const Products = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const message = location.state?.message;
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
  return (
    <>
      <br />
      <br />
      <br />
      <br />
      <br />
      <header className="masthead text-center py-5 mt-5 bg-primary text-white">
        <div className="container">
          {message && <div className="alert alert-info">{message}</div>}

          <div className="masthead-subheading h3">اختر حسب مهنتك</div>
        </div>
      </header>
      <div className="container">
        <div className="home-page">
          <section className="page-section">
            <div className="container">
              <div className="row g-4">
                <div className="col-md-6">
                  <div
                    className="card h-100 text-center p-4 shadow-sm"
                    style={{ borderRadius: "15px", cursor: "pointer" }}
                    onMouseOver={(e) =>
                      (e.currentTarget.style.transform = "scale(1.05)")
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.transform = "scale(1)")
                    }
                  >
                    <div className="card-body">
                      <FaUserTie className="mb-3" size={50} color="#44e" />
                      <h3 className="card-title">قيادة ادارية</h3>
                      <p className="card-text">إدارة وتنظيم الأعمال الإدارية</p>
                    </div>
                  </div>
                </div>

                <div className="col-md-6">
                  <div
                    className="card h-100 text-center p-4 shadow-sm"
                    style={{ borderRadius: "15px", cursor: "pointer" }}
                    onClick={() => navigate("/forms")}
                    onMouseOver={(e) =>
                      (e.currentTarget.style.transform = "scale(1.05)")
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.transform = "scale(1)")
                    }
                  >
                    <div className="card-body">
                      <FaChalkboardTeacher
                        className="mb-3"
                        size={50}
                        color="#44e"
                      />
                      <h3 className="card-title">تدريسي</h3>
                      <p className="card-text">التدريس والإشراف الأكاديمي</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div
                    className="card h-100 text-center p-4 shadow-sm"
                    style={{ borderRadius: "15px", cursor: "pointer" }}
                    onMouseOver={(e) =>
                      (e.currentTarget.style.transform = "scale(1.05)")
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.transform = "scale(1)")
                    }
                  >
                    <div className="card-body">
                      <FaUser className="mb-3" size={50} color="#44e" />
                      <h3 className="card-title">موظف</h3>
                      <p className="card-text">
                        أعمال الموظفين والإدارة اليومية
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div
                    className="card h-100 text-center p-4 shadow-sm"
                    style={{ borderRadius: "15px", cursor: "pointer" }}
                    onMouseOver={(e) =>
                      (e.currentTarget.style.transform = "scale(1.05)")
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.transform = "scale(1)")
                    }
                  >
                    <div className="card-body">
                      <FaUserInjured className="mb-3" size={50} color="#44e" />
                      <h3 className="card-title">حالة خاصة</h3>
                      <p className="card-text">
                        إدارة الحالات الخاصة والاستثنائية
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
};
export default Products;
