import React, { useState, useEffect } from 'react';
import axios from 'axios';
import styled from 'styled-components';
import { jwtDecode } from "jwt-decode";
import { useNavigate } from 'react-router-dom';
import { FaStar } from 'react-icons/fa';

const Container = styled.div`
  font-family: 'Arial', sans-serif;
  padding: 40px 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
`;const StarsWrapper = styled.div`
display: flex;
margin-left: 160px; 

`;


const Wrapper = styled.div`
  width: 90%;
  max-width: 800px;
  background-color: white;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  padding: 30px;
  text-align: center;
`;

const Title = styled.h1`
  margin-bottom: 20px;
`;

const ClinicDetails = styled.div`
//   text-align: left;
`;

const CommentSection = styled.div`
  margin-top: 20px;
`;

const Comment = styled.p`
  background-color: #f9f9f9;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ddd;
  margin-bottom: 10px;
`;

const App = () => {
  const [clinic, setClinic] = useState(null);
  const [comments, setComments] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/');
    } else {
      try {
        const decodedToken = jwtDecode(token);
        const userRole = decodedToken.userRole;

        if (userRole !== 'Admin') {
          navigate('/');
        } else {
          const clinicId = decodedToken.clinic_id; 
          fetchClinicDetails(clinicId);
          fetchComments(clinicId);
        }
      } catch (error) {
        console.error('Invalid token:', error);
        navigate('/');
      }
    }
  }, [navigate]);
  const clinicLinks = [
    { id: 19, url: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSGYGSQCH8Xt4jxU1B5iaGXPL4wON4KcB9IdEtjesLjH7R97GjKnBtxHVEw2g75LCMQ8UNVk1EsBqEJ/pubhtml?gid=234778037&single=true", name: "راس العين" },
    { id: 17, url: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSGYGSQCH8Xt4jxU1B5iaGXPL4wON4KcB9IdEtjesLjH7R97GjKnBtxHVEw2g75LCMQ8UNVk1EsBqEJ/pubhtml?gid=258012577&single=true", name: "وكالة الغوث - بلاطة" },
    { id: 16, url: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSGYGSQCH8Xt4jxU1B5iaGXPL4wON4KcB9IdEtjesLjH7R97GjKnBtxHVEw2g75LCMQ8UNVk1EsBqEJ/pubhtml?gid=2106231747&single=true", name: "مديرية الصحة - المخفية" },
    { id: 18, url: "https://docs.google.com/spreadsheets/d/e/2PACX-1vSGYGSQCH8Xt4jxU1B5iaGXPL4wON4KcB9IdEtjesLjH7R97GjKnBtxHVEw2g75LCMQ8UNVk1EsBqEJ/pubhtml?gid=2098737&single=true", name: "وكالة الغوث - مخيم العين" },
  ];
  
  const fetchClinicDetails = (clinicId) => {
    axios.get('http://localhost:8888/APIS/showallclincName')
      .then((response) => {
        const clinicData = response.data.clinics.find(clinic => clinic.clinic_id === clinicId);
        setClinic(clinicData);
      })
      .catch((error) => console.error('Error fetching clinic details:', error));
  };

  const fetchComments = (clinicId) => {
    axios.get(`http://localhost:8888/APIS/getComments/${clinicId}`)
      .then((response) => setComments(response.data.comments))
      .catch((error) => console.error('Error fetching comments:', error));
  };

  return (
    <Container>
      {clinic ? (
        <Wrapper>
          <Title>{clinic.name}</Title>
          <ClinicDetails>
  <p>
    متوسط التقييم: 
    {clinic.badge !== undefined && clinic.badge !== null
      ? `${clinic.badge.toFixed(1)} / 5`
      : "لم يتم تقييم هذه العيادة بعد."}
  <p>  </p>

         <StarsWrapper>
                        {[...Array(5)].map((_, i) => (
                          <FaStar
                            key={i}
                            color={i < clinic.badge ? "#FFD700" : "#ccc"}
                            size={16}
                          />
                        ))}
                      </StarsWrapper> 



  </p>

  {clinic && (
    <div>
      {clinicLinks
        .filter(link => link.id === clinic.clinic_id)
        .map(link => (
          <a key={link.id} href={link.url} target="_blank" rel="noopener noreferrer">
            <button>افتح جوجل شيت لترى اجوبة الاستطلاع عيادة {link.name}</button>
          </a>
        ))}
    </div>  )}


</ClinicDetails>

          <CommentSection>
            <h3>التعليقات</h3>
            {comments.length > 0 ? (
              comments.map((comment, index) => (
                <Comment key={index}>{comment.comment}</Comment>
              ))
            ) : (
              <p>لا توجد تعليقات بعد.</p>
            )}
          </CommentSection>
        </Wrapper>
      ) : (
        <p>جاري تحميل بيانات العيادة...</p>
      )}
    </Container>
  );
};

export default App;
