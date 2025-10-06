import React from 'react';
import { useNavigate } from 'react-router-dom';
import photo from '../images/dcb1b1517e38c5514cd7d5e12a45026e.jpg'; 
import './sch.css'; 
import { FaPlusCircle, FaTrashAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import IconsBar from "./Icon1";

function Sch() {
  const navigate = useNavigate();

  return (

    <div className='div12'>

<IconsBar />

<img
            src={photo}
            alt="photo"
           className='photo'
          />
         



      <h1> إدارة المواعيد</h1>
<p className='p147'>يمكنك بكل سهولة حجز موعد جديد، تعديل مواعيدك أو حتى الاطلاع على المواعيد المحجوزة سابقًا</p>

      <div className="features22">
        <Link to="/Scheduler" className="box22 bb123">
          <FaPlusCircle className="icon22" />
          <h4>اضافة موعد جديد</h4>
        </Link>
        <Link to="/Future_bookings" className="box22">
          <FaTrashAlt  className="icon22" />
          <h4> لرؤية المواعيد القادمة او حدفهم  </h4>
        </Link>
       
      </div>

      
      </div>
  );
}

export default Sch;
