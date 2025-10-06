import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import axios from 'axios';
import './SignupPage.css';
import regIMG from '../images/motherhood.gif'; 

const SignupPage = () => {
  const [momId, setMomId] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [bloodType, setBloodType] = useState('');
  const [childrenCount, setChildrenCount] = useState('');
  const [husbandName, setHusbandName] = useState('');
  const [husbandId, setHusbandId] = useState('');
  const [address, setAddress] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [message, setMessage] = useState(''); 
  
  const navigate = useNavigate(); 

  const handleRegister = async () => {
    if (!momId || !email || !password || !name || !birthDate || !bloodType || !childrenCount || !husbandName || !husbandId || !address || !contactNumber) {
      alert('أدخل بياناتك بشكل كامل من فضلك!');
      return;
    }

    try {
      const response = await axios.post('http://localhost:8888/APIS/register', {
        momId,
        email,
        password,
        name,
        birthDate,
        bloodType,
        childrenCount,
        husbandName,
        husbandId,
        address,
        contactNumber,
      });

      setMessage('تم التسجيل بنجاح!');
      setTimeout(() => {
        navigate('/'); 
      }, 2000); 

    } catch (error) {
      setMessage(error.response ? error.response.data.message : 'فشل التسجيل.');
    }
  };

  return (
    <div className="form-container">
     
      <img src={regIMG} alt="regIMG" className="regIMG" />

      <h1 className="title">إنشاء حساب</h1>

  <div className="input-row">
    <div className="input-container">
      <label className="label">رقم هوية الأم</label>
      <input
        className="input"
        type="number"
        value={momId}
        onChange={(e) => setMomId(e.target.value)}
      />
    </div>
    <div className="input-container">
      <label className="label">البريد الإلكتروني</label>
      <input
        className="input"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
    </div>
  </div>

  <div className="input-row">
    <div className="input-container">
      <label className="label">كلمة المرور</label>
      <input
        className="input"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
    </div>
    <div className="input-container">
      <label className="label">اسم الأم</label>
      <input
        className="input"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
    </div>
  </div>

  <div className="input-row">
    <div className="input-container">
      <label className="label">عدد الأطفال</label>
      <input
        className="input"
        type="number"
        value={childrenCount}
        onChange={(e) => setChildrenCount(e.target.value)}
      />
    </div>
    <div className="input-container">
      <label className="label">اسم الزوج</label>
      <input
        className="input"
        type="text"
        value={husbandName}
        onChange={(e) => setHusbandName(e.target.value)}
      />
    </div>
  </div>

  <div className="input-row">
    <div className="input-container">
      <label className="label">رقم هوية الزوج</label>
      <input
        className="input"
        type="number"
        value={husbandId}
        onChange={(e) => setHusbandId(e.target.value)}
      />
    </div>
    <div className="input-container">
      <label className="label">العنوان</label>
      <input
        className="input"
        type="text"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />
    </div>
  </div>

  <div className="input-row">
    <div className="input-container">
      <label className="label">رقم الهاتف</label>
      <input
        className="input"
        type="tel"
        value={contactNumber}
        onChange={(e) => setContactNumber(e.target.value)}
      />
    </div>
    <div className="input-container">
      <label className="label">تاريخ الميلاد</label>
      <input
        className="input"
        type="date"
        value={birthDate}
        onChange={(e) => setBirthDate(e.target.value)}
      />
    </div>
  </div>

  <div className="input-container">
    <label className="label inputss">فصيلة دم الأم</label>
    <select 
      className="input inputs"
      value={bloodType}
      onChange={(e) => setBloodType(e.target.value)}
    >
      <option value="">حدد فصيلة الدم</option>
      <option value="A+">A+</option>
      <option value="A-">A-</option>
      <option value="B+">B+</option>
      <option value="B-">B-</option>
      <option value="AB+">AB+</option>
      <option value="AB-">AB-</option>
      <option value="O+">O+</option>
      <option value="O-">O-</option>
    </select>
  </div>
  
  <button className="button" onClick={handleRegister}>
    تسجيل
  </button>

        {message && <div className="message">{message}</div>}

        <div className="login-container">
          <span>هل لديك حساب؟ </span>
          <a href="/" className="login-link">تسجيل الدخول</a>
        </div>
      </div>
   
  );
};

export default SignupPage;
