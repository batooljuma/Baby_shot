import React from "react";
import "./RegisterChildren.css"; 
import family from "../images/2f10de99-17f7-4e35-83e3-600a7dbf0c1c.webp";
import { FaCheckCircle, FaSyringe, FaBaby, FaRegHeart, FaChartLine, FaCalculator  } from "react-icons/fa"; 
import { Link } from "react-router-dom";
import IconsBar from "./Icon1";

function RegisterChildren() {
  return (
    <div className="">
         <IconsBar />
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
        <p >
          اكتشفي كل ما تحتاجينه عن صحة أطفالك في مكان واحد <br></br>من فحوصاتهم،
          وطعوماتهم، إلى تتبع نموهم وإحصائياتهم الدقيقة <br></br> 
       
          <br></br> <br></br> 
        <h3 style={{color:"white"}}> اجعلي العناية بصحة
          أطفالك أسهل وأسرع
          </h3></p>
      </div>
      <img src={family} alt="family" className="family" />

      <div className="features1">
        <Link to="/Timeline" className="box">
          <FaCheckCircle className="icon" />
          <h4>سجل فحوصات</h4>
        </Link>
        <Link to="/VaccineDetails" className="box">
          <FaSyringe className="icon" />
          <h4>سجل طعومات</h4>
        </Link>
        <Link to="/ChildBooklet" className="box">
          <FaBaby className="icon" />
          <h4>معلومات الطفل</h4>
        </Link>
      </div>
      <br></br> <br></br> 

      <div className="features2">
        <Link to="/SideEffect" className="box">
          <FaRegHeart className="icon" />
          <h4>آثار جانبية متوقعة</h4>
        </Link>
        <Link to="/CalculaterTochild" className="box">
          <FaCalculator  className="icon" />
          <h4>حاسبة نمو الطفل</h4>
        </Link>
        <Link to="/Charts" className="box">
          <FaChartLine className="icon" />
          <h4>مقاييس وإحصائيات الطفل</h4>
        </Link>
      </div>
    </div>
  );
}

export default RegisterChildren;