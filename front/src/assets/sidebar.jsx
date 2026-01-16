import { useNavigate } from "react-router-dom";
import {
  FaUser,
  FaBook,
  FaChartLine,
  FaTasks,
  FaGraduationCap,
  FaFileAlt,
} from "react-icons/fa";

const Sidebar = () => {
  const navigate = useNavigate();
  let html_data = (
    <nav
      id="sidebar"
      className="bg-dark ms-3"
      style={{
        width: "250px",
        paddingTop: "210px",
      }}
    >
      <div className="list-unstyled components">
        <li className="mb-4">
          <button
            onClick={() => navigate("/userinfo")}
            className="download align-items-center justify-content-start"
            style={{
              width: "130%",
              background: "#fff",
              border: "none",
              transition: "background 0.3s ease",
            }}
            onMouseOver={(e) => (e.currentTarget.style.background = "#f0f0f0")}
            onMouseOut={(e) => (e.currentTarget.style.background = "#fff")}
          >
            <FaUser className="me-2" />
            <div className="text-dark">البيانات الشخصية</div>
          </button>
        </li>
        <li className="mb-4">
          <button
            onClick={() => navigate("/form1")}
            className="download align-items-center justify-content-start"
            style={{
              width: "130%",
              background: "#fff",
              border: "none",
              transition: "background 0.3s ease",
            }}
            onMouseOver={(e) => (e.currentTarget.style.background = "#f0f0f0")}
            onMouseOut={(e) => (e.currentTarget.style.background = "#fff")}
          >
            <FaBook className="me-2" />
            <div className="text-dark">المحور الاول</div>
          </button>
        </li>
        <li className="mb-4">
          <button
            onClick={() => navigate("/form2")}
            className="download align-items-center justify-content-start"
            style={{
              width: "130%",
              background: "#fff",
              border: "none",
              transition: "background 0.3s ease",
            }}
            onMouseOver={(e) => (e.currentTarget.style.background = "#f0f0f0")}
            onMouseOut={(e) => (e.currentTarget.style.background = "#fff")}
          >
            <FaChartLine className="me-2" />
            <div className="text-dark">المحور الثاني</div>
          </button>
        </li>
        <li className="mb-4">
          <button
            onClick={() => navigate("/form3")}
            className="download align-items-center justify-content-start"
            style={{
              width: "130%",
              background: "#fff",
              border: "none",
              transition: "background 0.3s ease",
            }}
            onMouseOver={(e) => (e.currentTarget.style.background = "#f0f0f0")}
            onMouseOut={(e) => (e.currentTarget.style.background = "#fff")}
          >
            <FaTasks className="me-2" />
            <div className="text-dark">المحور الثالث</div>
          </button>
        </li>
        <li className="mb-4">
          <button
            onClick={() => navigate("/form4")}
            className="download align-items-center justify-content-start"
            style={{
              width: "130%",
              background: "#fff",
              border: "none",
              transition: "background 0.3s ease",
            }}
            onMouseOver={(e) => (e.currentTarget.style.background = "#f0f0f0")}
            onMouseOut={(e) => (e.currentTarget.style.background = "#fff")}
          >
            <FaGraduationCap className="me-2" />
            <div className="text-dark">المحور الرابع</div>
          </button>
        </li>
        <li className="mb-4">
          <button
            onClick={() => navigate("/form5")}
            className="download align-items-center justify-content-start"
            style={{
              width: "130%",
              background: "#fff",
              border: "none",
              transition: "background 0.3s ease",
            }}
            onMouseOver={(e) => (e.currentTarget.style.background = "#f0f0f0")}
            onMouseOut={(e) => (e.currentTarget.style.background = "#fff")}
          >
            <FaFileAlt className="me-2" />
            <div className="text-dark">المحور الخامس</div>
          </button>
        </li>
      </div>
    </nav>
  );
  return html_data;
};
export default Sidebar;
