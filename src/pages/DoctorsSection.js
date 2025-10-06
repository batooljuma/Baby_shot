import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { jwtDecode } from "jwt-decode";
import { useNavigate } from 'react-router-dom';

const ClinicManager = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showAddDoctorForm, setShowAddDoctorForm] = useState(false);
  const [showDoctorTable, setShowDoctorTable] = useState(true);
  const [newDoctor, setNewDoctor] = useState({
    name: '',
    contact_number: '',
    doctor_id: '',  
    specialization: '', 
  });
  const handleDeleteDoctor = async (doctorId) => {
    if (window.confirm("هل أنت متأكد أنك تريد حذف هذا الطبيب؟")) {
      try {
        const apiUrl = `http://localhost:8888/APIS/deleteDoctor/${doctorId}`;
        const response = await axios.delete(apiUrl);
  
        if (response.status === 200 && response.data.message === 'تم حذف الدكتور بنجاح من جميع الجداول') {
          alert('تم حذف الطبيب بنجاح.');
          setDoctors(doctors.filter((doctor) => doctor.doctor_id !== doctorId));
        } else {
          alert('فشل في حذف الطبيب. تأكد من صحة البيانات.');
        }
      } catch (error) {
        console.error('خطأ أثناء حذف الطبيب:', error);
        alert('حدث خطأ أثناء الاتصال بالسيرفر.');
      }
    }
  };
  
  const navigate = useNavigate();

  const fetchDoctors = async (type) => {
    setLoading(true);
    setError('');
    setDoctors([]);

    try {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/");
        return;
      }

      const decodedToken = jwtDecode(token);
      const clinicId = decodedToken.clinic_id;

      const apiUrl =
        type === 'vaccination'
          ? `http://localhost:8888/APIS/vaccination-doctors/${clinicId}`
          : `http://localhost:8888/APIS/examination-doctors/${clinicId}`;

      const response = await axios.get(apiUrl);

      if (response.status === 200 && response.data.doctors) {
        setDoctors(response.data.doctors);
      } else {
        setError('لا توجد بيانات متاحة.');
      }
    } catch (err) {
      console.error('خطأ أثناء جلب البيانات:', err);
      setError('حدث خطأ أثناء الاتصال بالسيرفر.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddDoctor = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const decodedToken = jwtDecode(token);
      const clinicId = decodedToken.clinic_id;
  
      if (!clinicId) {
        setError("لم يتم العثور على رقم العيادة.");
        return;
      }
  
      const doctorData = {
        doctor_id: newDoctor.doctor_id,
        doctor_name: newDoctor.name, 
        specialization: newDoctor.specialization,
        clinic_id: clinicId,
        contact_number: newDoctor.contact_number
      };
  
      const response = await axios.post(
        `http://localhost:8888/APIS/addDoctor1`,
        doctorData
      );
  
      console.log(response);
  
      if (response.status === 200) {
        const resultMessage = `
        ${response.data.message}
        \nDoctor ID: ${response.data.doctor_id}
        \nEmail: ${response.data.email}
        \nPassword: ${response.data.plainPassword}
      `;
      
      alert(resultMessage);
        setDoctors([...doctors, response.data.doctor]);
        setShowAddDoctorForm(false);
      } else {
        alert("فشل في إضافة الطبيب.");
      }
    } catch (err) {
      console.error("خطأ أثناء إضافة الطبيب:", err);
      alert("حدث خطأ أثناء إضافة الطبيب.");
    } finally {
      setLoading(false);
    }
  };
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewDoctor((prev) => ({ ...prev, [name]: value }));
  };

  const handleSpecializationChange = (e) => {
    setNewDoctor((prev) => ({ ...prev, specialization: e.target.value }));
  };

  const renderDoctor = (doctor, index) => (
    <tr key={index} >
      <td>{doctor.doctor_id}</td>
      <td>{doctor.name}</td>
      <td>{doctor.contact_number}</td>
      <td>
        <button
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          onClick={() => handleDeleteDoctor(doctor.doctor_id)}
          title="حذف الطبيب"
        >
          🗑️
        </button>
      </td>
    </tr>
  );

  return (
    <div style={{ padding: '20px' }}>
      <svg
        width="100%"
        height="140"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="curve"
      >
        <path
          d="M0,50 C25,0 75,100 100,50 L100,0 L0,0 Z"
          fill="#7494ec"
        />
      </svg>   <h1>إدارة العيادة</h1>

      <div style={{ marginBottom: '20px' }}>
        <button
          onClick={() => {
            setShowDoctorTable(true);
            setShowAddDoctorForm(false);
            fetchDoctors('vaccination');
          }}
          style={{ marginRight: '10px', padding: '10px 20px' }}
        >
          عرض دكاترة التطعيم
        </button>
        <button
          onClick={() => {
            setShowDoctorTable(true);
            setShowAddDoctorForm(false);
            fetchDoctors('examination');
          }}
          style={{ padding: '10px 20px' }}
        >
          عرض دكاترة الفحص
        </button>
        <button
          onClick={() => {
            setShowAddDoctorForm(!showAddDoctorForm); 
            setShowDoctorTable(false);
          }}
          style={{ padding: '10px 20px', marginLeft: '10px' }}
        >
          {showAddDoctorForm ? "إغلاق النموذج" : "+ إضافة طبيب"}
        </button>
      </div>

      {showAddDoctorForm && (
        <div style={{marginLeft:"-20%",}}>
          <h3 style={{marginLeft:"20%"}}>إضافة طبيب جديد</h3>
          <form
  style={{
    direction: 'rtl',
    
    margin: '20px auto',
    padding: '20px',
    maxWidth: '600px',
    backgroundColor: '#f9f9f9',
    borderRadius: '8px', 
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  }}
  onSubmit={(e) => {
    e.preventDefault();
    handleAddDoctor();
  }}
>
  <input
    type="text"
    name="name"
    placeholder="اسم الطبيب"
    value={newDoctor.name}
    onChange={handleChange}
    required
    style={{
      padding: '10px',
      fontSize: '16px',
      borderRadius: '4px',
      border: '1px solid #ddd',
      backgroundColor: '#fff',
    }}
  />
  <input
    type="text"
    name="contact_number"
    placeholder="رقم الهاتف"
    value={newDoctor.contact_number}
    onChange={handleChange}
    required
    style={{
      padding: '10px',
      fontSize: '16px',
      borderRadius: '4px',
      border: '1px solid #ddd',
      backgroundColor: '#fff',
    }}
  />
  <input
    type="text"
    name="doctor_id"
    placeholder="رقم الهوية"
    value={newDoctor.doctor_id}
    onChange={handleChange}
    required
    style={{
      padding: '10px',
      fontSize: '16px',
      borderRadius: '4px',
      border: '1px solid #ddd',
      backgroundColor: '#fff',
    }}
  />
  <div style={{ display: 'flex'
    
    ,marginLeft:"-60%"
    }}>
    <label style={{ fontSize: '16px' }}>
      <input
        type="radio"
        name="specialization"
        value="دكتور فحوصات"
        checked={newDoctor.specialization === "دكتور فحوصات"}
        onChange={handleSpecializationChange}
      />
      دكتور فحوصات
    </label>
    <label style={{ fontSize: '16px' }}>
      <input
        type="radio"
        name="specialization"
        value="دكتور طعومات"
        checked={newDoctor.specialization === "دكتور طعومات"}
        onChange={handleSpecializationChange}
      />
      دكتور طعومات
    </label>
  </div>
  <button
    type="submit"
    style={{
      padding: '12px 25px',
      fontSize: '16px',
      color: 'white',
      border: 'none',
      borderRadius: '4px',
      cursor: 'pointer',
      transition: 'background-color 0.3s ease',
    }}
  >
    حفظ
  </button>
</form>

        </div>
      )}

      {loading && <p>جاري التحميل...</p>}

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {showDoctorTable && doctors.length > 0 && (
      <table
      border="1"
      style={{
        width: '100%',
        textAlign: 'center',
        marginTop: '20px',
        borderCollapse: 'collapse', 
        backgroundColor: '#f9f9f9',
        borderRadius: '8px', 
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
      }}
      dir="rtl"
    >
      <thead>
        <tr
          style={{
            backgroundColor: '#7494ec',
            color: 'white', 
            fontSize: '18px', 
            fontWeight: 'bold', 
          }}
        >
          <th>رقم الهوية</th>
          <th>الاسم</th>
          <th>رقم الهاتف</th>
          <th>إجراءات</th>
        </tr>
      </thead>
      <tbody>
        {doctors.map((doctor, index) => renderDoctor(doctor, index))}
      </tbody>
    </table>
    
      )}
    </div>
  );
};

export default ClinicManager;
