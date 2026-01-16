import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { landing } from "./project";
import {
  FaChalkboardTeacher,
  FaUserTie,
  FaUserGraduate,
  FaUser,
  FaUserMd,
  FaUserCog,
  FaUserCheck,
  FaUserShield,
  FaUserNinja,
} from "react-icons/fa";
const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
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
      <br />
      <div className="forms-selection-page">
        <header className="masthead text-center py-5 bg-primary text-white">
          <div className="container">
            {message && <div className="alert alert-info">{message}</div>}
            <div className="masthead-heading display-4 mb-4">
              استمارات التقييم للتدريسيين
            </div>
            <div className="masthead-subheading h3">اختر حسب وظيفتك</div>
          </div>
        </header>

        <div className="container py-5">
          <div className="row g-4 justify-content-center">
            <div className="col-md-4">
              <div
                className="card h-100 text-center p-4 shadow-sm"
                style={{ borderRadius: "15px", cursor: "pointer" }}
                onClick={() => navigate("/userinfo")}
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
                  <h3 className="card-title">اعضاء الهيئة التدريسية</h3>
                  <button className="btn btn-info mt-3">دخول</button>
                </div>
              </div>
            </div>
            <div className="col-md-4">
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
                  <h3 className="card-title">التدريسي الاداري</h3>
                  <button className="btn btn-info mt-3">دخول</button>
                </div>
              </div>
            </div>
            <div className="col-md-4">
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
                  <FaUserGraduate className="mb-3" size={50} color="#44e" />
                  <h3 className="card-title">
                    اعضاء الهيئة التدريسية غير المكلفين بمهام ادارية او تدريسية
                  </h3>
                  <button className="btn btn-info mt-3">دخول</button>
                </div>
              </div>
            </div>
            <div className="col-md-4">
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
                  <h3 className="card-title">التدريسي المتفرغ جزئيا</h3>
                  <button className="btn btn-info mt-3">دخول</button>
                </div>
              </div>
            </div>
            <div className="col-md-4">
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
                  <FaUserMd className="mb-3" size={50} color="#44e" />
                  <h3 className="card-title">
                    التدريسي المتفرغ لأعراض البحث العلمي
                  </h3>
                  <button className="btn btn-info mt-3">دخول</button>
                </div>
              </div>
            </div>
            <div className="col-md-4">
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
                  <FaUserCog className="mb-3" size={50} color="#44e" />
                  <h3 className="card-title">
                    الباحث التدريسي في المراكز والوحدات البحثية
                  </h3>
                  <button className="btn btn-info mt-3">دخول</button>
                </div>
              </div>
            </div>
            <div className="col-md-4">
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
                  <FaUserCheck className="mb-3" size={50} color="#44e" />
                  <h3 className="card-title">التدريسي في المراكز الخدمية</h3>
                  <button className="btn btn-info mt-3">دخول</button>
                </div>
              </div>
            </div>
            <div className="col-md-4">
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
                  <FaUserShield className="mb-3" size={50} color="#44e" />
                  <h3 className="card-title">
                    الباحث التدريسي في المراكز والوحدات البحثية والخدمية المتفرغ
                    جزئيا
                  </h3>
                  <button className="btn btn-info mt-3">دخول</button>
                </div>
              </div>
            </div>
            <div className="col-md-4">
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
                  <FaUserNinja className="mb-3" size={50} color="#44e" />
                  <h3 className="card-title">التدريسي في الأقسام الداخلية</h3>
                  <button className="btn btn-info mt-3">دخول</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Header;
