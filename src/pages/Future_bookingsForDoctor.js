import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import axios from "axios";
import "./Future_bookingsForDoctor.css";

function DoctorPage() {
  const [doctorInfo, setDoctorInfo] = useState({
    clinicName: "",
    doctorName: "",
    clinicPhone: "",
    doctorPhone: "",
  });

  const [appointments, setAppointments] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [loading, setLoading] = useState(true);

  const formatVaccineText = (text) => {
    const vaccineMap = {
      month0: "حديث الولادة",
      month1: "الشهر الأول",
      month2: "الشهر الثاني",
      month4: "الشهر الرابع",
      month6: "الشهر السادس",
      month12: "السنة الأولى",
      month18: "السنة والنصف",
      year6: "السنة السادسة",
      year15: "السنة الخامسة عشرة",
    };
    return vaccineMap[text] ? `طعم ${vaccineMap[text]}` : "غير محدد";
  };

  const fetchData = async () => {
    try {
      setLoading(true);
  
      const token = localStorage.getItem("token");
      if (!token) {
        console.error("Token not found.");
        return;
      }
  
      const decodedToken = jwtDecode(token);
      const clinicId = decodedToken.clinic_id;
      const formattedDate = selectedDate.toISOString().split("T")[0];
  
      const appointmentsResponse = await axios.get(
        `http://localhost:8888/APIS/appointments/${formattedDate}/${clinicId}`
      );
  
      const updatedAppointments = await Promise.all(
        appointmentsResponse.data.map(async (appointment) => {
          try {
            const childResponse = await axios.get(
              `http://localhost:8888/APIS/showallchildrenbyid/${appointment.child_id}`
            );
  
            const parentResponse = await axios.get(
              `http://localhost:8888/APIS/registrations/${childResponse.data.users[0].parent_id}`
            );
  
            const childName = childResponse.data.users[0].name;
            const parentName = parentResponse.data.name;
            const fatherName = parentResponse.data.husbandName;
              const vaccineResponse = await axios.get(
              `http://localhost:8888/APIS/getNextAge/${appointment.child_id}`
            );
  
            return {
              ...appointment,
              childName,
              parentName,
              fatherName,
              nextVaccine: vaccineResponse.data.nextAge,
            };
          } catch (error) {
            console.error(`Error fetching child and parent details for appointment ${appointment.record_id}:`, error);
            return appointment;
          }
        })
      );
  
      setAppointments(updatedAppointments); 
    } catch (error) {
      console.error("Error fetching appointments:", error);
    } finally {
      setLoading(false); 
    }
  };
  
  

  const updateAppointmentStatus = async (recordId, newStatus) => {
    const token = localStorage.getItem("token");
  
    if (!token) {
      console.error("No token found.");
      return;
    }
  
    try {
      const decodedToken = jwtDecode(token);
      const doctorId = decodedToken.id;
  
      const response = await fetch(
        `http://localhost:8888/APIS/updateAppointmentStatus`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            record_id: recordId,
            status: newStatus,
            doctor_id: doctorId,
          }),
        }
      );
  
      if (response.ok) {
        setAppointments((prevAppointments) =>
          prevAppointments.map((appointment) => {
            if (appointment.record_id === recordId) {
              if (newStatus === "مكتملة") {
                console.log(
                  `تم نقل الطفل (${appointment.child_id}) لاتمام الطعم (${appointment.nextVaccine})`
                );
                  fetch(`http://localhost:8888/APIS/updateVaccineStatusDONE`, {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                  },
                  body: JSON.stringify({
                    id_child: appointment.child_id,
                    nextVaccine: appointment.nextVaccine,
                  }),
                })
                  .then((res) => {
                    if (res.ok) {
                      console.log(
                        `تم تحديث حالة الطفل (${appointment.child_id}) بنجاح للطعم (${appointment.nextVaccine}).record_id =(${appointment.record_id}) .`

                    
                      );





                      fetch(`http://localhost:8888/APIS/deleteNotificationsToDONE`, {
                        method: "delete",
                        headers: {
                          "Content-Type": "application/json",
                          Authorization: `Bearer ${token}`,
                        },
                        body: JSON.stringify({
                          readedValue: appointment.record_id,
                        
                        }),
                        
                      })
                      fetch(`http://localhost:8888/APIS/deleteNotificationsToDONE`, {
                        method: "delete",
                        headers: {
                          "Content-Type": "application/json",
                          Authorization: `Bearer ${token}`,
                        },
                        body: JSON.stringify({
                          readedValue: appointment.record_id+1,
                        
                        }),
                        
                      })

                      .then((res) => {
                        if (res.ok) {
                          console.log(
                            `تم الحذف بنجاح .record_id =(${appointment.record_id}) .$$
                            تم الحذف بنجاح .record_id =(${appointment.record_id+1}) .
                            
                            `
    
                        
                          );

                        } else {
                          console.error(
                            `فشل تحديث حالة الطفل (${appointment.child_id}).`
                          );
                        }
                      })
                      .catch((error) => {
                        console.error(
                          `حدث خطأ أثناء محاولة تحديث حالة الطفل (${appointment.child_id}):`,
                          error
                        );
                      });



                    } else {
                      console.error(
                        `فشل تحديث حالة الطفل (${appointment.child_id}).`
                      );
                    }
                  })
                  .catch((error) => {
                    console.error(
                      `حدث خطأ أثناء محاولة تحديث حالة الطفل (${appointment.child_id}):`,
                      error
                    );
                  });
              }
              return { ...appointment, status: newStatus };
            }
            return appointment;
          })
        );
      } else {
        console.error("Failed to update appointment status.");
      }
    } catch (error) {
      console.error("Error updating appointment status:", error);
    }
  };
  
    useEffect(() => {
    fetchData();
  }, [selectedDate]);

  return (
    <div className="doctor-page">
      <div className="datepicker-container">
        <h3>اختر التاريخ</h3>
        <DatePicker
          selected={selectedDate}
          onChange={(date) => setSelectedDate(date)}
          dateFormat="yyyy-MM-dd"
          className="datepicker"
          inline
        />
      </div>
      <div className="appointments-list">
        <h2>المواعيد</h2>
        {loading ? (
          <p>جاري تحميل البيانات...</p>
        ) : appointments.length > 0 ? (
          <table className="appointments-table">
            <thead>
              <tr>
                <th>الوقت</th>
                <th>رقم الطفل</th>
                <th>اسم الطفل</th>
                <th>الحالة</th>
                <th>الطعم </th>
                <th>تعديل الحالة</th>
              </tr>
            </thead>
            <tbody>
  {appointments.map((appointment) => {
    let backgroundColor = '';
    if (appointment.status === 'مكتملة') {
      backgroundColor = '#d4edda';
    } else if (appointment.status === 'مجدولة') {
      backgroundColor = '#cce5ff';
    }

    return (
      <tr key={appointment.record_id} style={{ backgroundColor }}>
        <td>{appointment.appointment_time}</td>
        <td>{appointment.child_id}</td>
        <td>{appointment.childName} {appointment.fatherName}</td>
        <td>{appointment.status}</td>
        <td>{formatVaccineText(appointment.nextVaccine)}</td>
        <td>
          <div className="radio-buttons">
            <label>
              <input
                type="radio"
                name={`status-${appointment.record_id}`}
                value="مجدولة"
                checked={appointment.status === "مجدولة"}
                onChange={() =>
                  updateAppointmentStatus(appointment.record_id, "مجدولة")
                }

                disabled={appointment.status === "مكتملة"} 

              />
              مجدولة
            </label>
            <label>
            <input
  type="radio"
  name={`status-${appointment.record_id}`}
  value="مكتملة"
  checked={appointment.status === "مكتملة"}
  onChange={() =>
    updateAppointmentStatus(
      appointment.record_id,
      "مكتملة",
      appointment.child_id,
      appointment.nextVaccine
    )
  }
  disabled={appointment.status === "مكتملة"} 

/>

              مكتملة
            </label>
           
          </div>
        </td>
      </tr>
    );
  })}
</tbody>

          </table>
        ) : (
          <p>لا توجد مواعيد مسجلة.</p>
        )}
      </div>
    </div>
  );
}

export default DoctorPage;
