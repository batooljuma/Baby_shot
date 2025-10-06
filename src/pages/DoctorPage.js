import React, { useState, useEffect } from "react";
import "./doctor.css";
import { FaCalendarAlt } from "react-icons/fa";
import { FaPhoneAlt, FaClinicMedical, FaUserMd } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { FaCheckCircle,FaPlus, FaSyringe, FaBaby, FaComments , FaClipboardList, FaCalculator  } from "react-icons/fa"; 
import "./RegisterChildren.css";
import { Link } from "react-router-dom"; 

import doctors from "../images/55-removebg-preview.png";

function DoctorPage() {
  const [doctorInfo, setDoctorInfo] = useState({
    clinicName: "",
    doctorName: "",
    clinicPhone: "",
    doctorPhone: ""
  });

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
    } else {
      try {
        const decodedToken = jwtDecode(token);
        const userRole = decodedToken.userRole;

        if (userRole !== "Doctor") {
          navigate("/");
        } else {
          const clinicId = decodedToken.clinic_id;
          fetchClinicInfo(clinicId, token);
        }
      } catch (error) {
        navigate("/");
      }
    }
  }, [navigate]);

  const fetchClinicInfo = async (clinicId, token) => {
    try {
      const response = await fetch(`http://localhost:8888/APIS/showclinicnameByid/${clinicId}`, {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (data && data.users.length > 0) {
        const clinic = data.users[0]; 
        setDoctorInfo({
          clinicName: clinic.name,
          doctorName: clinic.doctorName || "غير معروف", 
          clinicPhone: clinic.phone || "غير معروف",
          doctorPhone: clinic.doctorPhone || "غير معروف"
        });
      } else {
        setDoctorInfo({
          clinicName: "غير معروف",
          doctorName: "غير معروف",
          clinicPhone: "غير معروف",
          doctorPhone: "غير معروف"
        });
      }
    } catch (error) {
      console.error('Error fetching clinic info:', error);
    }
  };
//          



return (
  <div className="">
     <img src={doctors} alt="doctors" className="family" />
    <svg
      width="100%"
      height="600"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="curve"
    >
      <path
        d="M0,50 C25,0 75,100 100,50 L100,0 L0,0 Z"
        fill="#7494ec"
      />
    </svg>

    <div className="content">
<div className="info-item">
<FaUserMd  className="iconS" />
<p style={{color:"#7494ec"}}>...</p>
<p>! أهلاً دكتور</p> 
<p> اطّلع على تفاصيل الاطفال وتواصل مع الأمهات بكل سهولة </p> 







</div>
    </div>

    <div className="features1">
      <Link to="/TimelineForallChildren" className="box">
        <FaCheckCircle className="icon" />
        <h4>سجل فحوصات جميع الاطفال</h4>
      </Link>
      <Link to="/VaccineDoctor" className="box">
        <FaSyringe className="icon" />
        <h4>سجل طعومات</h4>
      </Link>
      <Link to="/ChildBookletforAllChildren" className="box">
        <FaBaby className="icon" />
        <h4>معلومات جميع الاطفال</h4>
      </Link>
    </div>
    <br></br> <br></br> 

    <div className="features2">
      <Link to="/Future_bookingsForDoctor" className="box">
        <FaCalendarAlt className="icon" />
        <h4>عرض مواعيد العيادة</h4>
      </Link>
      <Link to="/ClinicChatPage" className="box">
        <FaComments   className="icon" />
        <h4>محادثة الامهات</h4>
      </Link>
      <Link to="/VaccineDetailsDOCTOR" className="box">
        <FaClipboardList className="icon" />
        <h4>الطعومات في العيادة </h4>
      </Link>



      <Link to="/SchedulerScreenFromDoctor" className="box">
        <FaPlus className="icon" />
        <h4>حجز موعد جديد</h4>
      </Link>
      
    </div>
  </div>
);
}

export default DoctorPage;
