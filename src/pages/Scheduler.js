import React, { useState, useEffect, useMemo } from "react";
import { jwtDecode } from 'jwt-decode';
import './Scheduler.css'; 
import "react-datepicker/dist/react-datepicker.css"; 
import DatePicker from "react-datepicker"; 
import Schedulerrr from '../images/8f7776ba639ad8e957bab5f1359c124c.jpg'; 
import { FaClinicMedical, FaUserMd ,FaRegClipboard } from "react-icons/fa";
import NotificationService from './NotificationService'; 
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; 
import IconsBar from "./Icon1";

const Scheduler = () => {
  const handleButtonClick = () => {
    NotificationService.showNotification('info', 'تم بنجاح', 'تم وضعك في قائمة الانتظار  في حال أصبح هذا الموعد مُتاحاً');
  };
  const times = useMemo(() => {
    return Array.from({ length: (15 - 8) * 4 }, (_, i) => {
      const hour = 8 + Math.floor(i / 4);
      const minutes = (i % 4) * 15;
      const time = `${String(hour).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;

      return time;
    }).filter(time => time < "15:00");
  }, []);
  

  

  const [table, setTable] = useState(Array(times.length).fill("متاح"));
  const [selectedDate, setSelectedDate] = useState("");
  const [dayOfWeek, setDayOfWeek] = useState("");
  const [username, setUsername] = useState("");
  const [parentInfo, setParentInfo] = useState({});
  const [selectedClinicId, setSelectedClinicId] = useState("");
  const [children, setChildren] = useState([]);
  const [selectedChild, setSelectedChild] = useState("");
  const [message, setMessage] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedDoctorId, setSelectedDoctorId] = useState(""); 
  const [doctorNames, setDoctorNames] = useState({});
  const [clinicss, setClinicss] = useState([]);
  const [clinics, setClinics] = useState([]); 
  const [showAdditionalBooking, setShowAdditionalBooking] = useState(false);

  const [clinicName, setClinicName] = useState('');



  useEffect(() => {
    const fetchDoctors = async () => {
      if (!selectedClinicId) return;

      try {
        const doctorRes1 = await fetch(`http://localhost:8888/APIS/getdoctorsByclinic1/${selectedClinicId}`);
        const doctorRes2 = await fetch(`http://localhost:8888/APIS/getdoctorsByclinic2/${selectedClinicId}`);

        const doctor1 = await doctorRes1.json();
        const doctor2 = await doctorRes2.json();

        setDoctorNames({
          vaccinationDoctor: doctor1[0]?.name || "غير موجود",
          examinationDoctor: doctor2[0]?.name || "غير موجود",
        });
      } catch {
        console.error("Error fetching doctors");
      }
    };

    fetchDoctors();
  }, [selectedClinicId]);
 
 
  useEffect(() => {
    fetch(`http://localhost:8888/APIS/getclinirenByid/${selectedClinicId}`)  
      .then((response) => response.json())
      .then((data) => setClinicss(data.users));
  }, []);
  

 
  useEffect(() => {
   
const token = localStorage.getItem("token");
let decodedToken; 
if (token) {
    decodedToken = jwtDecode(token);
    setParentInfo({ parentId: decodedToken.id });
    console.log(`Selected parentInfo.parentId: ${decodedToken.id}`);
    console.log("decodedToken3",decodedToken);
}


    
    setUsername(decodedToken.email); 

    const fetchParentInfo = async () => {
      try {
        const res = await fetch(`http://localhost:8888/APIS/getnamePerantbyemail/${decodedToken.email}`);
        const data = await res.json();
        const { name, husbandName, id } = data.users[0] || {};
        setParentInfo({ momName: name, husbandName, parentId: id });
      } catch {
        console.error("Error fetching parent info");
      }
    };

    const fetchClinics = async () => {
      try {
        const res = await fetch("http://localhost:8888/APIS/showallclincName");
        const data = await res.json();
        setClinics(data.clinics || []);
      } catch {
        console.error("Error fetching clinics");
      }
    };
    

    const fetchChildren = async () => {
      try {
        const res = await fetch(`http://localhost:8888/APIS/getChildrenByParentId/${decodedToken.id}`);
        const data = await res.json();
        setChildren(data.users || []);
      } catch {
        console.error("Error fetching children");
      }
    };

    fetchParentInfo();
    fetchClinics();
    fetchChildren();
  }, []);

  useEffect(() => {
    if (!selectedDate || !selectedClinicId) return;
    fetchAppointments(selectedDate, selectedClinicId);
  }, [selectedDate, selectedClinicId, times]);

  const fetchAppointments = async (date, clinicId) => {
    try {
      const res = await fetch(`http://localhost:8888/APIS/appointments/${date}/${clinicId}`);
      const appointments = await res.json();
      const bookedTimes = appointments.map((app) => app.appointment_time.slice(0, 5));
      const updatedTable = times.map((time) =>
        bookedTimes.includes(time) ? "محجوز" : "متاح"
      );
      setTable(updatedTable);
    } catch {
      console.error("Error fetching appointments");
    }
  };


  useEffect(() => {
    const fetchDoctors = async () => {
      if (!selectedClinicId) return;

      try {
        const res = await fetch(`http://localhost:8888/APIS/getdoctorsByclinic1/${selectedClinicId}`);
        const doctors = await res.json();
        
        if (doctors && doctors.length > 0) {
          setSelectedDoctorId(doctors[0].doctor_id);
        } else {
          setSelectedDoctorId("");
        }
      } catch {
        console.error("Error fetching doctors");
      }
    };

    fetchDoctors();
  }, [selectedClinicId]);

  const handleDateChange = (date) => {
    const formattedDate = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
    setSelectedDate(formattedDate);
  };

  const handleToggle = (index) => {
    if (table[index] === "محجوز") {
      alert("هذا الموعد محجوز.");
      return;
    }

    const updatedTable = table.map((status, i) =>
      i === index ? "محدد" : status === "محجوز" ? "محجوز" : "متاح"
    );
    setTable(updatedTable);
    setSelectedTime(times[index]);

    setMessage(
      `تم تحديد اليوم ${dayOfWeek} بتاريخ ${selectedDate} للطفل ${selectedChild} في عيادة ${clinics.find(clinic => clinic.clinic_id === selectedClinicId)?.name} الساعة ${times[index]}.`
    );
  };

 









  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decodedToken = jwtDecode(token);
        setParentInfo({ parentId: decodedToken.id }); 
        console.log(`Sent parentId: ${decodedToken.id}`);
        setUsername(decodedToken.email);
      } catch (error) {
        console.error("Error decoding token:", error); 
      }
    } else {
      console.warn("No token found in localStorage."); 
    }
  }, []);
  





const [showSuccessMessage, setShowSuccessMessage] = useState(false);
const [bookingDetails, setBookingDetails] = useState({});





const handleToggle2 = (index) => {
  const time = times[index]; 
  setSelectedTime(time);     
  console.log("Time selected:", time);
};

const handleSubmit = async () => {
  if (!selectedDate || !selectedTime || !selectedClinicId || !selectedChild) {
    alert("يرجى تحديد جميع البيانات.");
    return;
  }

  try {
    const doctorRes1 = await fetch(`http://localhost:8888/APIS/getdoctorsByclinic1/${selectedClinicId}`);
    const doctor1 = await doctorRes1.json();
    const firstDoctorId = doctor1[0]?.doctor_id;
    const firstDoctorName = doctor1[0]?.doctor_name; 

    if (!firstDoctorId) {
      alert("لا يمكن العثور على طبيب للحجز الأول.");
      return;
    }

    const doctorRes2 = await fetch(`http://localhost:8888/APIS/getdoctorsByclinic2/${selectedClinicId}`);
    const doctor2 = await doctorRes2.json();
    const secondDoctorId = doctor2[0]?.doctor_id;
    const secondDoctorName = doctor2[0]?.doctor_name; 

    if (!secondDoctorId) {
      alert("لا يمكن العثور على طبيب للحجز الثاني.");
      return;
    }

    console.log("Selected Date:", selectedDate);
    console.log("Selected Time:", selectedTime);
    console.log("Selected Clinic ID:", selectedClinicId);
    console.log("Selected Child:", selectedChild);
    console.log("Sent parentId:", parentInfo.parentId); 
    console.log("Selected firstDoctorId:", firstDoctorId);
    if (!parentInfo.parentId) {
      console.error("parentId is missing. Please check the token decoding process.");
      return;
    }
    // الحجز الأول
    const requestBody1 = {
      child_id: selectedChild,
      appointment_day: selectedDate,
      appointment_time: selectedTime,
      status: "مجدولة",
      reason: "طعم",
      clinic_id: selectedClinicId,
      parent_id: parentInfo.parentId,
      doctor_id: null,

    };

    const res1 = await fetch("http://localhost:8888/APIS/book-appointment", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody1),
    });

    if (!res1.ok) {
      const errorData = await res1.json();
      console.error("Error from server for first booking:", errorData);
      alert(`خطأ في الحجز الأول: ${errorData.message || "تعذر تثبيت الحجز."}`);
      return;
    }

    const [hours, minutes] = selectedTime.split(":").map(Number);
    const newTime = new Date(0, 0, 0, hours, minutes + 15).toTimeString().slice(0, 5);

    const requestBody2 = {
      child_id: selectedChild,
      appointment_day: selectedDate,
      appointment_time: newTime,
      status: "مجدولة",
      reason: "فحص",
      clinic_id: selectedClinicId,
      parent_id: parentInfo.parentId, 
      doctor_id:null,

    };

    const res2 = await fetch("http://localhost:8888/APIS/book-appointment", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody2),
    });

    if (!res2.ok) {
      const errorData = await res2.json();
      console.error("Error from server for second booking:", errorData);
      alert(`خطأ في الحجز الثاني: ${errorData.message || "تعذر تثبيت الحجز."}`);
      return;
    }

    setBookingDetails({
      clinicName: clinics.find(clinic => clinic.clinic_id === selectedClinicId)?.name,
      firstDoctorName,
      secondDoctorName,
      selectedTime,
      secondTime: newTime,
    });

    setShowSuccessMessage(true); 
   
    await fetchAppointments(selectedDate, selectedClinicId);
  } catch (error) {
    console.error("Error:", error);
    alert("حدث خطأ أثناء تثبيت الحجوزات.");
  }
};

const handleBooking = async () => {
  
  console.log(" pendingBookings Selected Date:", selectedDate);
  console.log(" pendingBookings Selected Time:", selectedTime);
  console.log("pendingBookings Selected Clinic ID:", selectedClinicId);
  console.log("pendingBookings Selected Child:", selectedChild);
  console.log("pendingBookings Sent parentId:", parentInfo.parentId); 

  if (!selectedDate || !selectedTime || !selectedClinicId || !selectedChild) {
    alert("يرجى تحديد جميع البيانات.");
    return;
  }

  try {
    const doctorRes1 = await fetch(`http://localhost:8888/APIS/getdoctorsByclinic1/${selectedClinicId}`);
    const doctor1 = await doctorRes1.json();
    const firstDoctorId = doctor1[0]?.doctor_id;
    const firstDoctorName = doctor1[0]?.doctor_name; 

    if (!firstDoctorId) {
      alert("لا يمكن العثور على طبيب للحجز الأول.");
      return;
    }

    const doctorRes2 = await fetch(`http://localhost:8888/APIS/getdoctorsByclinic2/${selectedClinicId}`);
    const doctor2 = await doctorRes2.json();
    const secondDoctorId = doctor2[0]?.doctor_id;
    const secondDoctorName = doctor2[0]?.doctor_name; 

    if (!secondDoctorId) {
      alert("لا يمكن العثور على طبيب للحجز الثاني.");
      return;
    }
    console.log("pendingBookings Selected firstDoctorId:", firstDoctorId);

    // الحجز الأول
    const requestBody1 = {
      child_id: selectedChild,
      appointment_day: selectedDate,
      appointment_time: selectedTime,
      status: "مجدولة",
      reason: "طعم",
      clinic_id: selectedClinicId,
      parent_id: parentInfo.parentId,
      doctor_id: null,

    };

    const res1 = await fetch("http://localhost:8888/APIS/pendingBookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody1),
    });

    if (!res1.ok) {
      const errorData = await res1.json();
      console.error("Error from server for first booking:", errorData);
      alert(`خطأ في الحجز الأول: ${errorData.message || "تعذر تثبيت الحجز."}`);
      return;
    }

    const [hours, minutes] = selectedTime.split(":").map(Number);
    const newTime = new Date(0, 0, 0, hours, minutes + 15).toTimeString().slice(0, 5);

    const requestBody2 = {
      child_id: selectedChild,
      appointment_day: selectedDate,
      appointment_time: newTime,
      status: "مجدولة",
      reason: "فحص",
      clinic_id: selectedClinicId,
      parent_id: parentInfo.parentId,
      doctor_id: null,
    };

    const res2 = await fetch("http://localhost:8888/APIS/pendingBookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody2),
    });

    if (!res2.ok) {
      const errorData = await res2.json();
      console.error("Error from server for second booking:", errorData);
      alert(`خطأ في الحجز الثاني: ${errorData.message || "تعذر تثبيت الحجز."}`);
      return;
    }

    setBookingDetails({
      clinicName: clinics.find(clinic => clinic.clinic_id === selectedClinicId)?.name,
      firstDoctorName,
      secondDoctorName,
      selectedTime,
      secondTime: newTime,
    });

   
    await fetchAppointments(selectedDate, selectedClinicId);
  } catch (error) {
    console.error("Error:", error);
    alert("حدث خطأ أثناء تثبيت الحجوزات.");
  }
};


  const handleChildChange = (e) => {
    setSelectedChild(e.target.value);
  };

  const handleClinicChange = (e) => {
    setSelectedClinicId(e.target.value);
  };
  useEffect(() => {
    fetch(`http://localhost:8888/APIS/getclinirenByid/${selectedClinicId}`)
      .then(response => response.json())
      .then(data => {
        if (data.users && data.users.length > 0) {
          setClinicName(data.users[0].name);
        }
      })
      .catch(error => console.error('Error fetching clinic data:', error));
  }, [selectedClinicId]);


  return (
    <div className="scheduler-container">
           <IconsBar />
           <img src={Schedulerrr} alt="Schedulerrr" className="Schedulerrr" />
      <h2 className="scheduler-title">تحديد موعد</h2>
      <div className="user-info">
      </div>
      <div className="form-group">
        <label>اختر التاريخ المناسب للتطعيم</label>
        <DatePicker
          selected={selectedDate ? new Date(selectedDate) : null}
          onChange={handleDateChange}
          minDate={new Date()}
          dateFormat="yyyy/MM/dd"
          className="datepicker"
          inline
        />
      </div>
      <div className="form-group">
        <label>اختر العيادة المناسبة لك</label>
        <select value={selectedClinicId} onChange={handleClinicChange}>
          <option value="">-- اختر عيادة --</option>
          {clinics.map((clinic, idx) => (
            <option key={idx} value={clinic.clinic_id}>
              {clinic.name}
            </option>
          ))}
        </select>
      </div>
      <div className="form-group">
        <label>: اختر الطفل المراد تطعيمه</label>
        <select value={selectedChild} onChange={handleChildChange}>
          <option value="">-- اختر طفل --</option>
          {children.map((child, idx) => (
            <option key={idx} value={child.child_id}>
              {child.name}
            </option>
          ))}
        </select>
      </div>
      {selectedDate && selectedClinicId && (
  <div className="schedule-table">
    <h2>مواعيد العيادة</h2>
    <div className="time-slots-container">
      {Array.from({ length: 14 - 8 }, (_, i) => {
        const hour = 8 + i;

        return (
          <div key={hour} className="hour-slot">
            <div className="hour">{`${hour}:00`}</div>
            <div className="quarter-slots">
              {Array.from({ length: 4 }, (_, quarter) => {
                const time = `${String(hour).padStart(2, "0")}:${String(quarter * 15).padStart(2, "0")}`;
                const status = table[times.indexOf(time)];
                let className = "";

                if (status === "محجوز") {
                  className = "booked";
                } else if (status === "محدد") {
                  className = "selected";
                } else {
                  className = "available";
                }

                return (
                  <div
                    key={quarter}
                    className={`quarter-slot ${className}`}
                    onClick={() => handleToggle(times.indexOf(time))}
                  >
                    {time}
                    {status === "محجوز" && (
                      <button
                        className="additional-booking-btn "
                        onClick={(e) => {
                          e.stopPropagation(); 
                          setShowAdditionalBooking(true); 
                          handleToggle2(times.indexOf(time)); 
                        }}
                        
                      >
                        <FaRegClipboard  /> 
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>

    {/* النافذة المنبثقة */}
    {showAdditionalBooking && (
  <div className="popup">
    <div className="popup-content">
     
      <p>
      عذراً، الوقت الذي اخترته محجوز بالفعل من قِبَل شخص آخر. في حال أصبح الوقت متاحاً (أي تم إلغاء الحجز السابق)، سنرسل لك إشعاراً. إذا قمت بتأكيد الحجز بعد الإشعار، سيتم نقل حجزك إلى هذا الوقت وإلغاء الحجز القديم.
      
      </p>
      <div className="popup-actions">
      <button
  onClick={() => {handleBooking();
    setShowAdditionalBooking(false); 
    handleButtonClick();
  }}
>
  موافق
</button>
        <button
          className="cancel-btn"
          onClick={() => setShowAdditionalBooking(false)
            
          }
        >
          إلغاء
        </button>
      </div>
    </div>
  </div>
)}

  </div>
)}

      <div className="form-group">
        <button onClick={handleSubmit} className="submit-button">إرسال</button>
        {showSuccessMessage && (
  <div className="success-message">
    <button className="close-button" onClick={() => setShowSuccessMessage(false)}>x</button>
    <p>
        <FaClinicMedical className="icon71" /> تم حجزك في العيادة: {clinicName}
      </p>
      <p>
        <FaUserMd className="icon72"/> مع دكتور التطعيمات  في الموعد: {bookingDetails.selectedTime}
      </p>
      <p>
        <FaUserMd className="icon73"/> و مع دكتور الفحوصات في الموعد: {bookingDetails.secondTime}
      </p>
  </div>
)}

      </div>

      <ToastContainer />

    </div>
  );
};

export default Scheduler;


