import React, { useState } from 'react';
import axios from 'axios';
import photo from '../images/6cc6e9dec84f15d3a8a5b6026d5d98ab.jpg';
import './SideEffect.css';
import IconsBar from "./Icon1";

const VaccineSideEffects = () => {
  const [vaccine, setVaccine] = useState('');
  const [disease, setDisease] = useState('');
  const [sideEffects, setSideEffects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false); 

  const handleSearch = async () => {
    setLoading(true);
    setError('');
    setSideEffects([]);
  
    try {
      const response = await axios.post('http://localhost:8888/APIS/chat', {
        disease: disease,
        vaccine: vaccine,
      });
  const cleanedText = response.data.text.replace(/[#*]/g, '');

  setSideEffects([cleanedText]);

  console.log("data is :", cleanedText); 

  
      setIsModalOpen(true);
    } catch (err) {
      setError('حدث خطأ أثناء البحث، يرجى المحاولة مرة أخرى.');
    } finally {
      setLoading(false);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className='div212'>
            <IconsBar />
            <h1>الآثارالجانبية للطعومات مع الأمراض حسب مرض طفلك</h1>
      <img src={photo} alt="photo5" className='photo5' />
      <h3>هذه الصفحة تساعدك في معرفة ما إذا كان طفلك يعاني من أعراض جانبية نتيجة تلقيه اللقاح، بناءً على حالته الصحية الحالية. لذا، يُطلب منك إدخال اسم اللقاح الذي سيأخذه طفلك وكذلك المرض الذي يعاني منه.</h3>

      <div className='di123'>
        <div className="inputGroup p1">
          <input
            type="text"
            value={vaccine}
            onChange={(e) => setVaccine(e.target.value)}
          />
          <label>إدخل اسم الطعم هنا </label>
        </div>

        <div className="inputGroup p2">
          <input
            type="text"
            value={disease}
            onChange={(e) => setDisease(e.target.value)}
          />
          <label>إدخل اسم المرض الذي يصيب طفلك </label>
        </div>

        <div className='buttt'>
          <button onClick={handleSearch}>ابحث</button>
          {loading && <p>  ... جارِ التحميل  </p>}
          {error && <p>{error}</p>}
        </div>
      </div>

      {isModalOpen && (
        <div className="modal ">
          <div className="modal-content modal12">
            <button className="close-btn" onClick={closeModal}>×</button>
            <h2>الآثار الجانبية</h2>
            <p>{sideEffects[0]}</p> 
          </div>
        </div>
      )}
    </div>
  );
};

export default VaccineSideEffects;
