import { Routes, Route } from "react-router-dom";
import { FormDataProvider } from "./assets/FormContext.jsx";
import "bootstrap/dist/js/bootstrap.js";
import "bootstrap/dist/css/bootstrap.css";
import "./assets/project.js";
import "./assets/project.css";
import Navbar from "./assets/navbar.jsx";
import Header from "./assets/home.jsx";
import Sidebar from "./assets/sidebar.jsx";
import Products from "./assets/products.jsx";
import Login from "./assets/login.jsx";
import Form1 from "./assets/form1.jsx";
import Form2 from "./assets/form2.jsx";
import Form3 from "./assets/form3.jsx";
import Form4 from "./assets/form4.jsx";
import Form5 from "./assets/form5.jsx";
import Form6 from "./assets/form6.jsx";
import Userform from "./assets/userform.jsx";

function App() {
  return (
    <>
      <FormDataProvider>
        <Navbar />
        <Routes>
          <Route
            path="/forms"
            element={
              <>
                <Header />
              </>
            }
          />
          <Route
            path="/form1"
            element={
              <>
                <Form1 />
                <Sidebar />
              </>
            }
          />
          <Route
            path="/form2"
            element={
              <>
                <Form2 />
                <Sidebar />
              </>
            }
          />
          <Route
            path="/form3"
            element={
              <>
                <Form3 />
                <Sidebar />
              </>
            }
          />
          <Route
            path="/form4"
            element={
              <>
                <Form4 />
                <Sidebar />
              </>
            }
          />
          <Route
            path="/form5"
            element={
              <>
                <Form5 />
                <Sidebar />
              </>
            }
          />
          <Route
            path="/form6"
            element={
              <>
                <Form6 />
                <Sidebar />
              </>
            }
          />
          <Route
            path="/userinfo"
            element={
              <>
                <Userform />
                <Sidebar />
              </>
            }
          />
          <Route
            path="/"
            element={
              <>
                <Products />
              </>
            }
          />
          <Route path="/Login" element={<Login />} />
        </Routes>
      </FormDataProvider>
    </>
  );
}

export default App;
