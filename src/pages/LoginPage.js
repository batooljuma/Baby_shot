import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./LoginPage.css";
import regIMG from "../images/motherhood.gif";
import "boxicons/css/boxicons.min.css";

import LOGOO from "../images/baby.gif";

function LoginPage() {
  const [momId, setMomId] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [bloodType, setBloodType] = useState("");
  const [childrenCount, setChildrenCount] = useState("");
  const [husbandName, setHusbandName] = useState("");
  const [husbandId, setHusbandId] = useState("");
  const [address, setAddress] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isRegisterActive, setIsRegisterActive] = useState(false);

  const navigate = useNavigate();

  const handleToggle = () => {
    setIsRegisterActive((prevState) => !prevState);
  };

  const handleRegister = async () => {
    if (
      !momId ||
      !email ||
      !password ||
      !name ||
      !birthDate ||
      !bloodType ||
      !childrenCount ||
      !husbandName ||
      !husbandId ||
      !address ||
      !contactNumber
    ) {
      alert("أدخل بياناتك بشكل كامل من فضلك!");
      return;
    }

    try {
      const response = await axios.post("http://localhost:8888/APIS/register", {
        momId,
        email,
        password,
        name,
        birthDate,
        bloodType,
        childrenCount,
        husbandName,
        husbandId,
        address,
        contactNumber,
      });
      setMessage("تم التسجيل بنجاح!");
      setTimeout(() => {
        navigate("/");
      }, 2000);
    } catch (error) {
      setMessage(
        error.response ? error.response.data.message : "فشل التسجيل."
      );
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:8888/APIS/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });
  
      const data = await response.json();
  
      if (response.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("clinic_id", data.clinic_id); 
        localStorage.setItem("roleMessage", data.roleMessage); 

        if (data.role === "Parent") {
          navigate("/HomePage");
        } else if (data.role === "Doctor") {
          navigate("/DoctorPage");
        } else if (data.role === "Admin") {
          navigate("/AdminPage");
        } else {
          setErrorMessage("غير مدعوم.");
        }
      } else {
        alert(data.message || "البريد الإلكتروني أو كلمة المرور غير صحيحة.");
      }
    } catch (error) {
      alert("حدث خطأ في الاتصال بالخادم");
    }
  };
  
  
  

  return (
    <div className={`cntainer ${isRegisterActive ? "active" : ""}`}>
      <div className="form-box login">
        <form onSubmit={handleSubmit}>
          <h1 className="h1h1">تسجيل الدخول</h1>
          <div className="input-box">
            <input
            className="testinput"
              type="email"
              placeholder="البريد الالكتروني"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <i className="bx bxs-user"></i>
          </div>
          <div className="input-box">
            <input
              type="password"
              placeholder="كلمة المرور"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <i className="bx bxs-lock-alt"></i>
          </div >
          <div className="mmaa">
          <a href="ForgotPasswordScreen">هل نسيت كلمة المرور؟</a>
          <button type="submit" className="btn">
            تسجيل الدخول
          </button>
        
          <p>لزيارة مواقعنا على مواقع التواصل الاجتماعي</p>
          <div className="social-icons">
            <a href="#">
              <i className="bx bxl-google"></i>
            </a>
            <a href="#">
              <i className="bx bxl-facebook"></i>
            </a>
            <a href="#">
              <i className="bx bxl-github"></i>
            </a>
            <a href="#">
              <i className="bx bxl-linkedin"></i>
            </a>
            </div>



          </div>
        </form>
      </div>

      <div className="form-box register">
      <form className="forr">
  <img src={regIMG} alt="regIMG" className="regIMG" />
  <h1 className="tt">إنشاء حساب</h1>


  <div className="form-roww">
      



<div class="inputGroup">
<input
      type="number"
      value={momId}
      onChange={(e) => setMomId(e.target.value)}
    /> 
        <label>رقم هوية الأم</label>
        </div>


<div class="inputGroup">

    <input
      type="email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
    />    <label>البريد الإلكتروني</label>
</div>

  </div>

  <div className="form-roww">
  <div class="inputGroup">

    <input
      type="password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
    />    <label>كلمة المرور</label>
</div>
<div class="inputGroup">

    <input
      type="text"
      value={name}
      onChange={(e) => setName(e.target.value)}
    />    <label>اسم الأم</label>
</div>

  </div>

  <div className="form-roww">
  <div class="inputGroup">
  <input
      type="number"
      value={childrenCount}
      onChange={(e) => setChildrenCount(e.target.value)}
    />    <label>عدد الأطفال</label>
</div>

<div class="inputGroup">
<input
      type="text"
      value={husbandName}
      onChange={(e) => setHusbandName(e.target.value)}
    />    <label>اسم الزوج</label>
</div>

  </div>

  <div className="form-roww">
  <div class="inputGroup">
  <input
      type="number"
      value={husbandId}
      onChange={(e) => setHusbandId(e.target.value)}
    />    <label>رقم هوية الزوج</label>
</div>
<div class="inputGroup">

    <input
      type="text"
      value={address}
      onChange={(e) => setAddress(e.target.value)}
    />    <label>العنوان</label>
    </div>

  </div>

  <div className="form-roww">
  <div class="inputGroup">
  <input
      type="tel"
      value={contactNumber}
      onChange={(e) => setContactNumber(e.target.value)}
    />    <label className="laal">رقم الهاتف</label>
</div>
<div class="inputGroup">

    <input
    className="dataa"
      type="date"
      value={birthDate}
      onChange={(e) => setBirthDate(e.target.value)}
    />    <label  className="dataaa">تاريخ الميلاد</label>
    </div>

  </div>

  <div className="form-roww">
    
  
<select  className="data"
      value={bloodType}
      onChange={(e) => setBloodType(e.target.value)}
    >
      <option value="">حدد فصيلة دم الام</option>
      <option value="A+">A+</option>
      <option value="A-">A-</option>
      <option value="B+">B+</option>
      <option value="B-">B-</option>
      <option value="AB+">AB+</option>
      <option value="AB-">AB-</option>
      <option value="O+">O+</option>
      <option value="O-">O-</option>
    </select></div>
  <button className="bb" onClick={handleRegister}>تسجيل</button>
  {message && <div className="message">{message}</div>}
</form>

      </div>

      <div className="toggle-box">
        <div className="toggle-panel toggle-left">
          <h1 style={{color:"white"}}>
            مرحبا بكم في   
            <br></br>BabyShot  </h1>
                    <br></br>
            <img src={LOGOO} alt="LOGO" className="LOGOO" />
            ليس لديك حساب؟
          <button className="btn register-btn " onClick={handleToggle}>
          سجل من هنا 
           </button>
        </div>

        <div className="toggle-panel toggle-right padd">
          <h1 style={{color:"white"}}>
          مرحبًا بك مرة أخرى
          <br></br> </h1> <br></br> 
          هل لديك حساب بالفعل؟
         
          <button className="btn login-btn " onClick={handleToggle}>
            تسجيل الدخول
          </button>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
