import React, { useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";
import deleteIcon from '../images/delete.png';
import './Future_bookings.css';
import photo1 from '../images/123.jpg';
import { ToastContainer } from 'react-toastify'; 
import NotificationService from './NotificationService';
import 'react-toastify/dist/ReactToastify.css';
import IconsBar from "./Icon1";

const FutureBookings = () => {
  const [children, setChildren] = useState([]);
  const [selectedChild, setSelectedChild] = useState("");
  const [appointments, setAppointments] = useState([]);

  const [clinicName, setClinicName] = useState('');

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const decodedToken = jwtDecode(token);
    const parentId = decodedToken.id;

    const fetchChildren = async () => {
      try {
        const res = await fetch(`http://localhost:8888/APIS/getChildrenByParentId/${parentId}`);
        const data = await res.json();
        setChildren(data.users || []);
      } catch {
        console.error("Error fetching children");
      }
    };

    fetchChildren();
  }, []);

  useEffect(() => {
    const fetchAppointments = async (childId) => {
      if (!childId) return;
      try {
        const res = await fetch(`http://localhost:8888/APIS/getFutureAppointmentsByChildId/${childId}`);
        const data = await res.json();
        setAppointments(data || []);
      } catch {
        console.error("Error fetching appointments");
      }
    };

    fetchAppointments(selectedChild);
  }, [selectedChild]);

  const handleChildChange = (e) => {
    setSelectedChild(e.target.value);
  };

  const handleDelete = async (recordId) => {
    try {
      await fetch(`http://localhost:8888/APIS/deleteSch/${recordId}`, {
        method: "DELETE",
      });
      // تحديث الصفحة
      const updatedAppointments = appointments.filter(app => app.record_id !== recordId);
      setAppointments(updatedAppointments);
    } catch {
      console.error("Error deleting appointment");
    }
  };
  
  
  const handleButtonClick = () => {

  NotificationService.showNotification(
    'error', 
    'تم الحذف بنجاح', 
    'تم حذف هذا الحجز'
  );};

  useEffect(() => {
    if (appointments.length > 0) {
      const clinicId = appointments[0].clinic_id; 
      fetch(`http://localhost:8888/APIS/getclinirenByid/${clinicId}`)
        .then(response => response.json())
        .then(data => {
          if (data.users && data.users.length > 0) {
            setClinicName(data.users[0].name);
          }
        })
        .catch(error => console.error('Error fetching clinic data:', error));
    }
  }, [appointments]); 
  
 
  return (
    <div className="div12">
      <IconsBar />



      <img
            src={photo1}
            alt="photo1"
           className='photo1'
          />

      <h1>اختيار الطفل الذي تريد عرض حجوزاته المستقبلية</h1>

      <div style={{ marginBottom: "20px" }}>
        <label htmlFor="childSelect" style={{ display: "block", fontSize: "16px", color: "gray" }}>اختر الطفل</label>
        <select
          id="childSelect"
          value={selectedChild}
          onChange={handleChildChange}
          style={{
            width: "25%",
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc",
            fontSize: "16px",
            color: "#34495e",
            backgroundColor: "#ecf0f1"
          }}
        >
          <option value="">-- اختر طفل --</option>
          {children.map((child) => (
            <option key={child.child_id} value={child.child_id}>
              {child.name}
            </option>
          ))}
        </select>
      </div>

      {appointments.length > 0 ? (
        <div>
          <h3 style={{ color: "black" }}>الحجوزات المستقبلية</h3>
          <ul style={{ marginLeft:"38%", width: "25%", padding: "0" }}>
            {appointments.map((appointment) => (
              <li
                key={appointment.record_id}
                style={{
                  background: "#f9f9f9",
                  border: "1px solid #ddd",
                  borderRadius: "5px",
                  margin: "10px 0",
                  padding: "15px",
                  boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
                  display: "flex",
                  alignItems: "center",
                  gap: "15px",
                }}
              >
                <img
                  src={deleteIcon}
                  alt="Delete"
                  style={{ width: "50px", height: "50px", cursor: "pointer" }}

 onClick={() => {
    handleButtonClick();
    handleDelete(appointment.record_id);
  }}                 />
                <div style={{ flex: 1 }}>
                  <strong>العيادة:</strong>{clinicName} <br />
                  <strong>اليوم:</strong> {new Date(appointment.appointment_day).toLocaleDateString()} <br />
                  <strong>الوقت:</strong> {appointment.appointment_time} <br />
                  <strong>الحالة:</strong> {appointment.status || "غير محدد"} <br />
                  <strong>موعد لِـ :</strong> {appointment.reason || "غير محدد"}  الطفل  <br />
                  <span className='spann'style={{ cursor: "pointer", color: "red"}} onClick={() => {
    handleButtonClick();
    handleDelete(appointment.record_id);
  }}>
    إلغاء الحجز
  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : selectedChild ? (
        <div style={{ textAlign: "center", color: "gray", marginTop: "20px" }}>
          <p>لا يوجد حجوزات مستقبلية لهذا الطفل</p>
        </div>
      ) : (
        <div style={{ textAlign: "center", color: "gray", marginTop: "20px" }}>
          <p>يرجى اختيار طفل لعرض الحجوزات</p>
        </div>
      )}
         <ToastContainer />
    </div>
  );
};

export default FutureBookings;
