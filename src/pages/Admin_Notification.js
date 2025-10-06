import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from "jwt-decode";

const AdminCancelAppointments = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [reason, setReason] = useState('');
  const [token, setToken] = useState('');
  const [showPicker, setShowPicker] = useState(false);
  const navigate = useNavigate(); 
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (storedToken) {
      setToken(storedToken);
    }
  }, []);

  const handleDateChange = (event) => {
    const date = new Date(event.target.value);
    setSelectedDate(date);
  };

  const handleSendNotification = async () => {
    if (!reason.trim()) {
      alert('يرجى كتابة سبب الإلغاء.');
      return;
    }

    if (!token) {
      alert('لم يتم العثور على التوكن.');
      return;
    }

    try {
      const decodedToken = jwtDecode(token);
      const clinicId = decodedToken.clinic_id;

      if (!clinicId) {
        alert('لم يتم العثور على معرف العيادة في التوكن.');
        return;
      }

      const formattedDate = selectedDate instanceof Date ? selectedDate.toISOString().split('T')[0] : ''; 

      const response = await axios.post('http://localhost:8888/APIS/delete-appointments', {
        appointment_date: formattedDate,
        reason,
        clinic_id: clinicId,
      });

      if (response.status === 200) {
        alert('تم إرسال الإشعارات للأهالي بنجاح.');
        setReason(''); 
      } else {
        alert('حدث خطأ أثناء إرسال الإشعارات.');
      }
    } catch (error) {
      console.error(error);
      alert('تعذر الاتصال بالخادم.');
    }
  };

  return (
    <div style={styles.containersss}>
      <h2 style={styles.title}>إلغاء المواعيد</h2>

      <label style={styles.label} >   : حدد تاريخ اليوم الذي تريد إلغاء مواعيده</label>
      <button style={styles.dateButton} onClick={() => setShowPicker(!showPicker)}>
        اختيار التاريخ
      </button>

      {showPicker && (
        <input
          type="date"
          value={selectedDate.toISOString().split('T')[0]} 
          onChange={handleDateChange}
          min={new Date().toLocaleDateString('en-CA')} 
        />
      )}

      <p style={styles.dateText}>
        التاريخ المحدد: {selectedDate.toLocaleDateString('en-CA')}
      </p>

      <label style={styles.label} >  : سبب الإلغاء</label>
      <input
        type="text"
        style={styles.input}
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        placeholder="اكتب سبب الإلغاء"
      />

      <button style={styles.submitButton} onClick={handleSendNotification}>
        إرسال الإشعار
      </button>

     
    </div>
  );
};

const styles = {
  containersss: {
    padding: '20px',
    backgroundColor: '#e6f0ff',
    borderRadius: '30px',
  },
  title: {
    fontSize: '28px',
  },
  label: {
    fontSize: '16px',
    marginVertical: '10px',
    color: '#444',
    fontWeight: 'bold',
  },
  input: {
    borderWidth: '1px',
    borderColor: '#ddd',
    borderRadius: '20px',
    padding: '12px',
    textAlign: 'right',
    width: '90%',
  },
  dateButton: {
    borderRadius: '20px',
    cursor: 'pointer',
  },
  dateText: {
    fontSize: '16px',
    color: '#555',
  },
  submitButton: {
    backgroundColor: '#7494ec',
    borderRadius: '20px',
    fontWeight: 'bold',
  },
};

export default AdminCancelAppointments;
