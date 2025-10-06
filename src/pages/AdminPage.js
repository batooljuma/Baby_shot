import "./RegisterChildren.css"; 
import family from "../images/Admin1.png"; 
import { FaStar, FaUserFriends,FaBell,FaChartPie,FaUserMd, FaBaby, FaRegHeart, FaChartLine, FaCalculator  } from "react-icons/fa"; // استيراد الأيقونات
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

import { FaUserShield } from "react-icons/fa";
function RegisterChildren() {
 
 
  const navigate = useNavigate();

  const [clinicName, setClinicName] = useState("غير معروف");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
    } else {
      try {
        const decodedToken = jwtDecode(token);
        const userRole = decodedToken.userRole;

        if (userRole !== "Admin") {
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

      if (data && data.users && data.users.length > 0) {
        const clinic = data.users[0];  
        setClinicName(clinic.name || "غير معروف");
      } else {
        setClinicName("غير معروف");
      }
    } catch (error) {
      console.error('Error fetching clinic info:', error);
      setClinicName("غير معروف");
    }
  };

  return (
    <div className="">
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
        <FaUserShield style={{ position:"absolute", marginTop:"105px",marginLeft:"70px",color: "white" }} /> {/* أيقونة الأدمن */}
<p   style={{marginTop:"100px"}}>
          مرحبا بك في صفحة ادمن   {clinicName} 
       <br></br>
           هنا يمكنك إدارة كل تفاصيل التطبيق بسهولة وفعالية، بدايةً من متابعة الأطباء والإحصائيات إلى الإشعارات وقوائم الأمهات. نتمنى لك تجربة إدارة ناجحة ومميزة
          </p>  
  
      </div>

      <img src={family} alt="family" className="family" />

      <div className="features1">
        <Link to="/DoctorsSection" className="box">
          <FaUserMd className="icon" />
          <h4> الأطباء</h4>
        </Link>
        <Link to="/ChildrenSection" className="box">
        <FaBaby className="icon" />

          <h4> الأطفال</h4>
        </Link>
        <Link to="/MothersSection" className="box">
          <FaUserFriends className="icon" />
          <h4> الامهات</h4>
        </Link>
      </div>

      <br /> <br />

      <div className="features2">
        <Link to="/StatisticsSection" className="box">
          <FaChartPie className="icon" />
          <h4 style={{ color: '#7494ec'}}> الإحصائيات </h4>
        </Link>
        <Link to="/Admin_Notification" className="box">
          <FaBell className="icon" />
          <h4 style={{ color: '#7494ec'}}>  إرسال إشعار</h4>
        </Link>
        










        <Link to="/RatingToAdmin" className="box">
          <FaStar className="icon" />
          <h4  style={{ color: '#7494ec'}}> التقيمات</h4>
        </Link>
      </div>
    </div>
  );
}

export default RegisterChildren;

