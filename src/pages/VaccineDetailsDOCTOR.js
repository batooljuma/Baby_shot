import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './VaccineDetails.css';
import { jwtDecode } from "jwt-decode";
import M0 from "../images/Z1.PNG"; 
import M1 from "../images/Z2.PNG"; 
import M2 from "../images/Z3.PNG";
import M4 from "../images/Z4.PNG";
import M6 from "../images/Z5.PNG"; 
import M12 from "../images/Z6.PNG"; 
import M18 from "../images/Z7.PNG";
import Y6 from "../images/Z8.PNG";
import Y15 from "../images/Z9.PNG"; 

const VaccineDetails = ({ vaccine, onClose }) => {
  if (!vaccine) return null;

  return (
    <div className="modal-overlay">
      <div className="vaccine-details-modal">
        <button className="close-btn" onClick={onClose}>X</button>
        <h3 style={{color:"white"}}>{vaccine.name}</h3>
        <div className="vaccine-info">
          <p><i className="fas fa-info-circle"></i> <strong> الوصف: </strong> {vaccine.description}</p>
          <p><i className="fas fa-users"></i> <strong>الفئة العمرية: </strong> {vaccine.age_group}</p>
          <p><i className="fas fa-pills"></i> <strong>طريقة الاعطاء:  </strong> {vaccine.delivery_method}</p>
          <p><i className="fas fa-syringe"></i> <strong>الجرعة:</strong> {vaccine.dosage_amount}</p>
          <p><i className="fas fa-exclamation-circle"></i> <strong>الآثار الجانبية:</strong> {vaccine.side_effects || 'لا توجد آثار جانبية موثقة.'}</p>
          
        </div>
      </div>
    </div>
  );
};

const VaccineList = () => {
  const [vaccines, setVaccines] = useState([]);
  const [selectedVaccine, setSelectedVaccine] = useState(null);
  const [children, setChildren] = useState([]);
  const [selectedChild, setSelectedChild] = useState("");
  const [childVaccines, setChildVaccines] = useState(null);
  const [vaccineInfo, setVaccineInfo] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [vaccineData, setVaccineData] = useState({ completedVaccines: [] });
  const [statusVisible, setStatusVisible] = useState(false);
  const navigate = useNavigate();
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
    if (!selectedChild) return;

    const fetchChildVaccines = async () => {
      try {
        const res = await fetch(`http://localhost:8888/APIS/vaccineschild/${selectedChild}`);
        const data = await res.json();
        setChildVaccines(data.users[0] || null);
      } catch {
        console.error("Error fetching child vaccines");
      }
    };

    fetchChildVaccines();
  }, [selectedChild]);

  useEffect(() => {
    fetch("http://localhost:8888/APIS/showallvaccines")
      .then(response => response.json())
      .then(data => setVaccines(data.vaccines))
      .catch(error => console.error("Error fetching vaccines:", error));
  }, []);

  useEffect(() => {
    if (!selectedChild) return;

    const fetchVaccineData = async () => {
      try {
        const data = await fetch(`http://localhost:8888/APIS/get-vaccine-status/${selectedChild}`);
        const result = await data.json();
        setVaccineData(result); 
      } catch (error) {
        console.error('Error fetching vaccine data:', error);
        setVaccineData({ completedVaccines: [] });
      }
    };

    fetchVaccineData();
  }, [selectedChild]);

  const handleChildChange = (e) => {
    setSelectedChild(e.target.value);
    if (e.target.value) {
      setStatusVisible(true);  
    } else {
      setStatusVisible(false); 
    }
  };

  const handleVaccineClick = (vaccine) => {
    setSelectedVaccine(vaccine);
  };

  const handleCloseModal = () => {
    setSelectedVaccine(null);
  };

  const divs = [
    { image: Y15, title: "السنة الخامسة عشر", info: "Td" },
    { image: Y6, title: "السنة السادسة", info: "OPV<br />DT" },
    { image: M18, title: "الشهر الثامن عشر", info: "MMRI<br />DPT<br />OPV" },
    { image: M12, title: "الشهر الثاني عشر", info: "MMRI<br />PCV" },
    { image: M6, title: "الشهر السادس", info: "Penta vaccine<br />DPT<br />Hep.B<br />Hib<br />Rotavac<br />OPV" },
    { image: M4, title: "الشهر الرابع", info: "PCV<br />OPV<br />Hib<br />DPT<br />Penta vaccine<br />Rotavac<br />Hep.B" },
    { image: M2, title: "الشهر الثاني", info: "IPV<br />DPT<br />Penta vaccine<br />Rotavac<br />OPV<br />Hib<br />Hep.B<br />PCV" },
    { image: M1, title: "الشهر الأول", info: "IPV" },
    { image: M0, title: "حديث الولادة", info: "BCG<br />Hep.B" }
  ];
 const handleInfoClick = async (vaccineName) => {
    try {
      const res = await fetch(`http://localhost:8888/APIS/showallvaccinesbyname/${encodeURIComponent(vaccineName)}`);
      const data = await res.json();
      setVaccineInfo(data.users[0] || null);
      setIsModalVisible(true);
    } catch (error) {
      console.error("Error fetching vaccine info:", error);
    }
  };
  


  const getVaccineName = (vaccineKey) => {
    const vaccineNames = {
      month0: "حديث الولادة",
      month1: "الشهر الأول",
      month2: "الشهر الثاني",
      month4: "الشهر الرابع",
      month6: "الشهر السادس",
      month12: "السنة",
      month18: "السنة ونصف",
      year6: "الست سنوات",
      year15: "الخمسة عشرة سنة",
    };
    return vaccineNames[vaccineKey] || vaccineKey; 
  };

























  const [nextVaccine, setNextVaccine] = useState(null); // لتخزين اسم الطعم
  const [nextVaccineDate, setNextVaccineDate] = useState(null); // لتخزين تاريخ الطعم
  

  useEffect(() => {
  if (!selectedChild) return; // إذا لم يتم اختيار طفل، لا تفعل شيء

    // جلب اسم الطعم القادم
    fetch(`http://localhost:8888/APIS/getNextAge/${selectedChild}`)
      .then(response => response.json())
      .then(data => {
        setNextVaccine(getVaccineName(data.nextAge)); // تخزين النص المقابل للطعم
      })
      .catch(error => console.error("Error fetching next age:", error));

    // جلب تاريخ الطعم القادم
    fetch(`http://localhost:8888/APIS/getChildAgeAndVaccine/${selectedChild}`)
      .then(response => response.json())
      .then(data => {
        setNextVaccineDate(data.nextVaccineDate); // تخزين تاريخ الطعم
      })
      .catch(error => console.error("Error fetching next vaccine date:", error));
  }, [selectedChild]);









  return (
    <div className="vaccine-list">
      <svg
        width="100%"
        height="180"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="curve"
      >
        <path d="M0,50 C25,0 75,100 100,50 L100,0 L0,0 Z" fill="#7494ec" />
      </svg>
      <h1>قائمة الطعومات </h1>
    
 




      <div className="containeRRr">
        {divs.map((div, index) => (
          <div key={index} className="card">
            <img src={div.image} alt={`Image ${index + 1}`} />
            <h3 className="title">{div.title}</h3>
            <div className="info" dangerouslySetInnerHTML={{ __html: div.info }} />
          </div>
        ))}
      </div>

    
{/* عرض اللقاحات */}
<h2 >  : معلومات الطعم    </h2>

<div className="vaccines-container">
  
  {vaccines.map((vaccine) => (
    <div
      key={vaccine.vaccine_id}
      className="vaccine-item"
      onClick={() => handleInfoClick(vaccine.name)} // تمرير اسم اللقاح لجلب المعلومات
    >
      {vaccine.name}
    </div>
  ))}
</div>

{/* نافذة المعلومات */}
{isModalVisible && vaccineInfo && (
  <VaccineDetails vaccine={vaccineInfo} onClose={() => setIsModalVisible(false)} />
)}

    </div>
  );
};

export default VaccineList;
