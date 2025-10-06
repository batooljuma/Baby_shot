import React, { useState, useEffect, useMemo } from "react";
import axios from 'axios';
import { jwtDecode } from "jwt-decode";
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import './ParentChildrenScreen.css'; 
import "react-datepicker/dist/react-datepicker.css";
import DatePicker from "react-datepicker"; 
import { FaClinicMedical, FaUserMd ,FaRegClipboard } from "react-icons/fa"; 
import NotificationService from './NotificationService'; 

const ParentChildrenScreen = () => {
const [bookingDetails, setBookingDetails] = useState({});
  const [clinicId, setClinicId] = useState(null);
  const [motherId, setMotherId] = useState('');
  const [parentID, setParentId] = useState('');
  const [selectedChild, setSelectedChild] = useState(null);
  const [bookedSlots, setBookedSlots] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const [selectedTime, setSelectedTime] = useState("");
  const [message, setMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false); 
 
   const [dayOfWeek, setDayOfWeek] = useState("");
   const [momId, setMomId] = useState(""); 
   const [children, setChildren] = useState([]);
 
  const handleButtonClick = () => {
    NotificationService.showNotification('info', 'تم بنجاح', 'تم وضعك في قائمة الانتظار  في حال أصبح هذا الموعد مُتاحاً');
  };
  const handleIconClick = (time) => {
    console.log("Icon clicked with time:", time); 
    setSelectedTime(time);
    setShowPopup(true);
  };
  
  const handleSearch = async () => {
    try {
      const motherResponse = await axios.get(`http://localhost:8888/APIS/mother/${momId}`);
    
      const id = motherResponse.data.id;
      setParentId(id);
      const response = await axios.get(
        `http://localhost:8888/APIS/getChildrenByParentId/${id}`

      );
      if (response.data.error) {
        setChildren([]);
      } else {
        setChildren(response.data.users);
      }
    } catch (error) {
      console.error("تفاصيل الخطأ:", error);
  
      if (error.response) {
        setChildren([]);
        console.error("تفاصيل استجابة الخادم:", error.response);
        alert("لا يوجد أم برقم الهوية هذا / لا يوجد أطفال لهذه الأم");

       
      } else if (error.request) {
        console.error("لم يتم تلقي استجابة من الخادم:", error.request);
        alert("الخادم لم يستجب. الرجاء التحقق من الاتصال.");
      } else {
        alert("حدث خطأ أثناء البحث. الرجاء المحاولة مرة أخرى.");
      }
    }
  };

  const fetchAppointments = async (date) => {
    try {
      const today = new Date().toISOString().split('T')[0]; 
      const selectedDate = date || today; 
      console.log("selectedDate : ",selectedDate,"clinicId",clinicId)
      const response = await axios.get(
        `http://localhost:8888/APIS/appointments/${selectedDate}/${clinicId}`
      );
  
      const appointments = response.data?.map((appointment) => appointment.appointment_time);
      console.log("Appointments:", appointments);
  
      setBookedSlots(appointments);
    } catch (error) {
      console.error("Error fetching appointments:", error);
    }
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
   


  const handleToggle = (index) => {
    const time = times[index];  
    const formattedTime = `${time}:00`;
    setSelectedTime(formattedTime); 
    console.log("Time selected:", formattedTime);
 
    if (bookedSlots.includes(time)) {
      alert("هذا الموعد محجوز.");
      return;
    }
   const updatedTable = table.map((status, i) =>
      i === index ? "محدد" : status === "محجوز" ? "محجوز" : "متاح"
    );
    setTable(updatedTable);
    setSelectedTime(times[index]);

    setMessage(
      `تم تحديد اليوم ${dayOfWeek} بتاريخ ${selectedDate} الساعة ${times[index]}.`
    );
  };
  


  useEffect(() => {
    const fetchClinicIdFromToken = async () => {
      try {
        const token = localStorage.getItem('token');
        if (token) {
          const decodedToken = jwtDecode(token);
          if (decodedToken.clinic_id) {
            setClinicId(decodedToken.clinic_id);
          }
        }
      } catch (error) {
        alert('Error: Failed to fetch or decode token');
      }
    };
    fetchClinicIdFromToken();
  }, []);

  useEffect(() => {
    if (clinicId && selectedDate) {
      fetchAppointments(selectedDate);
    }
  }, [clinicId, selectedDate]);

  const handleBooking = async (slotTime) => {
    const appointmentTime = `${slotTime}:00`;
    console.log("قيمة selectedChild: ",  selectedChild);
  console.log("قيمة clinicId: ", clinicId);
  console.log("قيمة selectedDate: ", selectedDate);
  console.log("قيمة selectedTime: ", `${selectedTime}:00`);
  
  console.log("قيمة parentID: ", parentID);

  
    if (!selectedChild || !clinicId || !selectedDate || !selectedTime) {
      alert('يرجى اختيار الطفل والتاريخ والوقت أولاً !');
      return;
    }

    try {
      const appointmentData = {
        child_id: selectedChild,
        appointment_day: selectedDate,
        appointment_time: `${selectedTime}:00`, 
        status: 'مجدولة',
        reason: 'طعم',
        clinic_id: clinicId,
        doctor_id: null,
        parent_id: parentID,
    };
    
      const response = await axios.post('http://localhost:8888/APIS/book-appointment', appointmentData);

      if (response.status === 201) {
      console.log("قيمة selectedChild: ",  selectedChild);
      console.log("قيمة clinicId: ", clinicId);
      console.log("قيمة selectedDate: ", selectedDate);
 const [hours, minutes] = selectedTime.split(':').map(Number);
 const time = new Date(); 
 time.setHours(hours);
 time.setMinutes(minutes); 
 time.setSeconds(0); 

 time.setMinutes(time.getMinutes() + 15);
   const checkupTime = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });

 console.log("قيمة checkupTime--->: ", checkupTime);




      console.log("قيمة parentID: ", parentID);
    
      const checkupAppointmentData = {
        child_id: selectedChild,
        appointment_day: selectedDate,
        appointment_time: `${checkupTime}`,
        status: 'مجدولة',
        reason: 'فحص',
        clinic_id: clinicId,
        doctor_id: null,
        parent_id: parentID
      };

      const checkupResponse = await axios.post(
        `http://localhost:8888/APIS/book-appointment`,
        checkupAppointmentData
      );

      if (checkupResponse.status === 201) {
        alert(`تم تثبيت هذا الحجز في الساعة ${selectedTime} للطعم وراجع طبيب الأطفال في الساعة ${checkupTime} للفحص.`);
        fetchAppointments( selectedDate);
      } else {
        throw new Error('حدث خطأ أثناء حجز موعد الفحص.');
      }
      }

     
    } catch (err) {
      console.error('Error booking appointment:', err.message);
      alert('حدث خطأ أثناء حجز الموعد.');
    }
  };
  const handleBookings = async (slotTime) => {
    const appointmentTime = `${slotTime}:00`;
    console.log("قيمة selectedChild: ",  selectedChild);
  console.log("قيمة clinicId: ", clinicId);
  console.log("قيمة selectedDate: ", selectedDate);
  console.log("قيمة selectedTime: ", `${selectedTime}:00`);
  
  console.log("قيمة parentID: ", parentID);

  
    if (!selectedChild || !clinicId || !selectedDate || !selectedTime) {
      alert('يرجى اختيار الطفل والتاريخ والوقت أولاً !');
      return;
    }

    try {
      const appointmentData = {
        child_id: selectedChild,
        appointment_day: selectedDate,
        appointment_time: `${selectedTime}:00`, 
        status: 'مجدولة',
        reason: 'طعم',
        clinic_id: clinicId,
        doctor_id: null,
        parent_id: parentID,
    };
    
      const response = await axios.post('http://localhost:8888/APIS/pendingBookings', appointmentData);

      if (response.status === 201) {
      console.log("قيمة selectedChild: ",  selectedChild);
      console.log("قيمة clinicId: ", clinicId);
      console.log("قيمة selectedDate: ", selectedDate);
 const [hours, minutes] = selectedTime.split(':').map(Number);
 const time = new Date(); 
 time.setHours(hours);
 time.setMinutes(minutes); 
 time.setSeconds(0); 

 time.setMinutes(time.getMinutes() + 15);
 


 
  const checkupTime = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });

 console.log("قيمة checkupTime--->: ", checkupTime);




      console.log("قيمة parentID: ", parentID);
    
      const checkupAppointmentData = {
        child_id: selectedChild,
        appointment_day: selectedDate,
        appointment_time: `${checkupTime}`,
        status: 'مجدولة',
        reason: 'فحص',
        clinic_id: clinicId,
        doctor_id: null,
        parent_id: parentID
      };

      const checkupResponse = await axios.post(
        `http://localhost:8888/APIS/pendingBookings`,
        checkupAppointmentData
      );

      if (checkupResponse.status === 201) {
        alert(`تم اضافة هذا الحجز  لقائمة الانتظار سيتم ارسال اشعار في حال توفر المكان `);
        fetchAppointments( selectedDate);
      } else {
        throw new Error('حدث خطأ أثناء حجز موعد الفحص.');
      }
      }

     
    } catch (err) {
      console.error('Error booking appointment:', err.message);
      alert('حدث خطأ أثناء حجز الموعد.');
    }
  };



  return (
    <div className="container232">
      <h2>أدخل رقم هوية الأم</h2>
      <div className="input-container">
      <input
      className="inn123"
  type="text"
  placeholder="أدخل رقم هوية الأم"
  value={momId} 
  onChange={(e) => {
    setMomId(e.target.value); 

  }}
/>
        <button className="inn1231" onClick={handleSearch}>بحث</button>
      </div>
      <div className="children-list">
  {children.length === 0 ? (
    <p></p>
  ) : (
    children.map((child) => (
      <button
        key={child.child_id}
        className={
          selectedChild === child.child_id ? "child-button selected" : "child-button"
        }
        onClick={() => setSelectedChild(child.child_id)}
      >
        {child.name}
      </button>
    ))
  )}
</div>
<DatePicker
  selected={selectedDate ? new Date(selectedDate) : null}
  onChange={(date) => {
    if (date instanceof Date && !isNaN(date)) {
      const formattedDate = date.toISOString().split("T")[0];
      setSelectedDate(formattedDate);

      setSelectedTime("");
      setTable(Array(times.length).fill("متاح")); 

      fetchAppointments(formattedDate);
    } else {
      console.error("Invalid date selected");
    }
  }}
  dateFormat="yyyy-MM-dd"
  placeholderText="اختر التاريخ"
  className="date-picker"
  inline
/>

<h2>مواعيد العيادة</h2>

<div className="time-slots">
    {times.map((time, index) => (
      <div
        key={index}
        className={`time-slot ${
          bookedSlots.includes(`${time}:00`) ? "booked" :
          selectedTime === time ? "selected" : "available"
        }`}
        onClick={() => handleToggle(index)}
      >
        {time}
        {bookedSlots.includes(`${time}:00`) && (
 <button
 className="additional-booking-btn"
 onClick={() => {
  console.log("Clicked time:", time);
  handleIconClick(time);


}}


>
 <FaRegClipboard />
</button>
)}

      </div>
    ))}
  </div>



{showPopup && (
    <div className="popup">
    <div className="popup-content">
     
      <p>
      عذراً، الوقت الذي اخترته محجوز بالفعل من قِبَل شخص آخر. في حال أصبح الوقت متاحاً (أي تم إلغاء الحجز السابق)، سنرسل لك إشعاراً. إذا قمت بتأكيد الحجز بعد الإشعار، سيتم نقل حجزك إلى هذا الوقت وإلغاء الحجز القديم.
      
      </p>
      <div className="popup-actions">
      <button
  onClick={() => {handleBookings();
    setShowPopup(false); 
    handleButtonClick();
  }}
>
  موافق
</button>
        <button
          className="cancel-btn"
          onClick={() => setShowPopup(false)
            
          }
        >
          إلغاء
        </button>
      </div>
    </div>
  </div>
)}

   <div className="form-group">
        <button onClick={handleBooking} className="submit-button">إرسال</button>
       

      </div>
    </div>
  );
};

export default ParentChildrenScreen;
