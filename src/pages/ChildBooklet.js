import React, { useEffect, useState } from 'react';
import axios from 'axios';
import FlipPage from 'react-flip-page';
import { jwtDecode } from 'jwt-decode';
import { FaCalendarAlt, FaMapMarkerAlt, FaWeight, FaBaby, FaHospital, FaRuler, FaHeartbeat, FaSyringe, FaIdCard } from 'react-icons/fa';
import './ChildBooklet.css';
import bbb from '../images/bbb.jpg';
import ggg from '../images/ggg.jpg';
import giphyg from '../images/147.gif'; 
import IconsBar from "./Icon1";

const ChildBooklet = () => {
  const [parent, setParent] = useState({ name: "", husbandName: "", id: "" });
  const [children, setChildren] = useState([]);
  const [selectedChildId, setSelectedChildId] = useState(null);
  const [childData, setChildData] = useState(null);

  const getTokenData = () => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        return jwtDecode(token);
      } catch (error) {
        console.error('Error decoding token:', error);
        return null;
      }
    }
    return null; 
  };

  const getGenderClass = (gender) => {
    return gender === 'Female' || gender === 'أنثى' ? 'female' : '';
  };

  const fetchParentData = async () => {
    const tokenData = getTokenData();
    if (!tokenData || !tokenData.email || !tokenData.id) return;

    try {
      const response = await axios.get(`http://localhost:8888/APIS/getnamePerantbyemail/${tokenData.email}`);
      const data = response.data;
      if (data && data.users && data.users.length > 0) {
        setParent({
          name: data.users[0].name,
          husbandName: data.users[0].husbandName,
          id: tokenData.id,
        });
      }
    } catch (error) {
      console.error("Error fetching parent data:", error);
    }
  };

  const getStyleForGender = (gender) => {
    if (gender === 'Female' || gender === 'أنثى') {
      return { color: "#FF69B4" }; 
    }
    return {}; 
  };

  const fetchChildrenData = async (parentId) => {
    try {
      const response = await axios.get(`http://localhost:8888/APIS/getChildrenByParentId/${parentId}`);
      const data = response.data;
      if (data && data.users) setChildren(data.users);
    } catch (error) {
      console.error("Error fetching children data:", error);
    }
  };

  const fetchChildData = async (childId) => {
    try {
      const response = await axios.get(`http://localhost:8888/APIS/showallchildrenbyid/${childId}`);
      const data = response.data;
      if (data && data.users && data.users.length > 0) setChildData(data.users[0]);
    } catch (error) {
      console.error("Error fetching child data:", error);
    }
  };

  useEffect(() => {
    fetchParentData();
  }, []);

  useEffect(() => {
    if (parent.id) fetchChildrenData(parent.id);
  }, [parent.id]);

  useEffect(() => {
    if (selectedChildId) fetchChildData(selectedChildId);
  }, [selectedChildId]);

  const getImage = (gender) => {
    if (gender === 'Male' || gender === 'ذكر') {
      return bbb; 
    } else if (gender === 'Female' || gender === 'أنثى') {
      return ggg;  
    }
    return 1; 
  };

  const styles = {
    imageContainer: {
      textAlign: 'center',
      marginBottom: '20px',
    },
    childImage5: {
      width: '200px',
      height: 'auto',
    },
    giphy:{
      position:'absolute',
      width: '400px',
      left :'2%',
      top:'50%',

    },
    giphyg:{
      position:'absolute',
      width: '400px',
      left :'2%',
      top:'45%',

    },
    curveee1:{position:'absolute',
      right :'0%',
      top:'0%',}
  };

  return (
    <div className='a474'>
      <IconsBar />

<svg  style={styles.curveee1} width="600" height="600" xmlns="http://www.w3.org/2000/svg" className="curveee1">
  <path d="M 600,300 A 300,300 0 0,1 300,0" fill="none" stroke="#7494ec" stroke-width="100" />
</svg>


 <img
                  src={giphyg}
                  alt="giphyg"
                  style={styles.giphyg}
                /> 
<div className="booklet-container">

         

      <h1 className="main-title">معلومات طفلك</h1>
      <p className="subtitle">اختر الطفل الذي تريد أن ترى معلوماته</p>

      <select
        className="child-select"
        onChange={(e) => setSelectedChildId(e.target.value)}
        defaultValue=""
      >
        <option value="" disabled>اختر الطفل</option>
        {children.map((child) => (
          <option key={child.child_id} value={child.child_id}>
            {child.name}
          </option>
        ))}
      </select>

      {childData && (
        <div className={`booklet ${getGenderClass(childData.gender)}`}>
        <FlipPage className={`flip-book ${getGenderClass(childData.gender)}`} style={getStyleForGender(childData.gender)} orientation="horizontal" showSwipeHint>
            <article className="book-page">
              <div className="ss" style={styles.imageContainer}>
                <img
                  src={getImage(childData.gender)}
                  alt="Child"
                  style={styles.childImage5}
                />
              </div>
              <h2 >{childData.name}</h2>

              <div className={`info-container ${getGenderClass(childData.gender)}`} style={getStyleForGender(childData.gender)}>
  <div className="icon">
    <FaIdCard />
  </div>
  <div className="title">رقم هوية الطفل :</div>
  <div className="value">{childData.child_id}</div>
</div>
            </article>

            <article className="book-page">
              <h2>معلومات الولادة</h2>
              <div className="info-container">
                <div className="icon">
                  <FaCalendarAlt />
                </div>
                <div className="title">تاريخ الميلاد:</div>
                <div className="value">{new Date(childData.date_of_birth).toLocaleDateString()}</div>
              </div>

              <div className="info-container">
                <div className="icon">
                  <FaMapMarkerAlt />
                </div>
                <div className="title">مكان الولادة:</div>
                <div className="value">{childData.birth_place}</div>
              </div>

              <div className="info-container">
                <div className="icon">
                  <FaHospital />
                </div>
                <div className="title">مستشفى الولادة:</div>
                <div className="value">{childData.birth_hospital}</div>
              </div>

              <div className="info-container">
                <div className="icon">
                  <FaBaby />
                </div>
                <div className="title">نوع الولادة:</div>
                <div className="value">{childData.birth_type}</div>
              </div>

              <div className="info-container">
                <div className="icon">
                  <FaSyringe />
                </div>
                <div className="title">عدد أسابيع الحمل:</div>
                <div className="value">{childData.pregnancy_weeks}</div>
              </div>
            </article>

            <article className="book-page">
              <h2>معلومات طبية</h2>
              <div className="info-container">
                <div className="icon">
                  <FaHeartbeat />
                </div>
                <div className="title">الحالة الطبية:</div>
                <div className="value">{childData.medical_conditions}</div>
              </div>

              <div className="info-container">
                <div className="icon">
                  <FaWeight />
                </div>
                <div className="title">الوزن عند الولادة:</div>
                <div className="value">{childData.birth_weight} كجم</div>
              </div>

              <div className="info-container">
                <div className="icon">
                  <FaRuler />
                </div>
                <div className="title">الطول عند الولادة:</div>
                <div className="value">{childData.birth_height} سم</div>
              </div>
            </article>
          </FlipPage>
        </div>
      )}
    </div>       </div>  
  );
};

export default ChildBooklet;
