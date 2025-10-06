import React, { useState, useEffect } from 'react';
import axios from 'axios';
import styled from 'styled-components';
import { FaStar } from 'react-icons/fa';
import zIndex from '@mui/material/styles/zIndex';
import IconsBar from "./Icon1";
import "./Rating.css";

const Container = styled.div`
  font-family: 'Arial', sans-serif;
  padding: 40px 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
`;

const Wrapper = styled.div`
  width: 90%;
  max-width: 1200px;
  background-color: white;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  padding: 30px;
  margin: 20px 0;
    min-height: 70vh;

`;

const Title = styled.h1`
  text-align: center;
  color: #4CAF50;
  margin-bottom: 30px;
  font-size: 36px;
`;
const ClinicList = styled.div`
  display: flex;
  flex-wrap: wrap;
  margin-top:2%;
    margin-left:15%;
 
`;

const ClinicCard = styled.div`
  background-color: #fff;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  margin: 10px;
  padding: 20px;
  width:35%; 
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease-in-out;
  transform: scale(1);

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
  }
`;



const ClinicName = styled.h3`
  color: #333;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const StarsWrapper = styled.div`
  display: flex;
  margin-left: 10px;
`;

const AverageRating = styled.div`
  color:rgb(44, 43, 41);
  font-size: 18px;
  margin: 10px 0;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Modal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
`;

const ModalContent = styled.div`
  background-color: #fff;
  padding: 20px;
  border-radius: 10px;
  width: 500px;
  text-align: center;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
`;

const RatingStars = styled.div`
  display: flex;
  justify-content: center;
  margin: 10px 0;
`;

const SubmitButton = styled.button`
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 16px;

 
`;

const CloseButton = styled.button`
  background-color: #ccc;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 16px;
  margin-top: 10px;

  &:hover {
    background-color: #aaa;
  }
`;

function App() {
  const [clinics, setClinics] = useState([]);
  const [selectedClinic, setSelectedClinic] = useState(null);
  const [rating, setRating] = useState(0);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');

  useEffect(() => {
    if (selectedClinic) {
      axios.get(`http://localhost:8888/APIS/getComments/${selectedClinic.clinic_id}`)
        .then((response) => setComments(response.data.comments))
        .catch((error) => console.error('Error fetching comments:', error));
    }
  }, [selectedClinic]);

  useEffect(() => {
    axios.get('http://localhost:8888/APIS/showallclincName')
      .then((response) => setClinics(response.data.clinics))
      .catch((error) => console.error('Error fetching clinics:', error));
  }, []);

  const handleRatingSubmit = () => {
    if (rating === 0) {
      alert('يرجى اختيار تقييم !');
      return;
    }

    axios.post('http://localhost:8888/APIS/addRating', {
      clinic_id: selectedClinic.clinic_id,
      rating: rating,
      comment: newComment
    })
      .then(() => {
        alert('تم إرسال التقييم بنجاح');
        setSelectedClinic(null);
        setRating(0);
        setNewComment('');
        axios.get('http://localhost:8888/APIS/showallclincName')
          .then((response) => setClinics(response.data.clinics))
          .catch((error) => console.error('Error fetching clinics:', error));
      })
      .catch((error) => console.error('Error submitting rating:', error));
  };

  return (
    <Container>       <IconsBar />
  
      <Wrapper>
      <svg
    width="100%"
    height="150"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 100"
    preserveAspectRatio="none"
    className="curveq"
  >
    <path
      d="M0,50 C25,0 75,100 100,50 L100,0 L0,0 Z"
      fill="#7494ec"
    />
  </svg>
        <h1 style={{color:"white",marginTop:"-13%",left:"43%"}}>قائمة العيادات</h1>
        <ClinicList>
          {clinics.map((clinic) => (
            <ClinicCard key={clinic.clinic_id} onClick={() => setSelectedClinic(clinic)}>
              <ClinicName>
                
                
                <StarsWrapper>
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      color={i < clinic.badge ? "#FFD700" : "#ccc"}
                      size={16}
                    />
                  ))}
                </StarsWrapper> : {clinic.name}
            
              </ClinicName>
              <div>  الموقع :  {clinic.address}</div>
              <div>  رقم التواصل :  { clinic.contact_number}</div>  
              <div>  ساعات الدوام من الثامنة صباحاً حتى الثانية ظهراً</div>  

              <AverageRating>تقيم العيادة :{clinic.badge}/5</AverageRating>


            </ClinicCard>
          ))}
        </ClinicList>

        {selectedClinic && (
          <Modal>
            <ModalContent>
              <h2>{selectedClinic.name}</h2>
              <p>متوسط التقييم: {selectedClinic.badge.toFixed(1)} / 5</p>
              <RatingStars>
                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    color={i < rating ? "#FFD700" : "#ccc"}
                    size={24}
                    onClick={() => setRating(i + 1)}
                    style={{ cursor: 'pointer' }}
                  />
                ))}
              </RatingStars>
              <textarea
                placeholder="اكتب تعليقك هنا..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                rows="4"
                style={{ direction: "rtl",  width: '90%', padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }}
              />
              <SubmitButton onClick={handleRatingSubmit}>إرسال التقييم</SubmitButton>
              <CloseButton onClick={() => setSelectedClinic(null)}>إغلاق</CloseButton>

              <div className="comments-container">
      <h3 className="comments-title">التعليقات:</h3>
      {comments.length > 0 ? (
        comments.map((comment, index) => (
          <div className="comment-card" key={index}>
            <p className="comment-text">{comment.comment}</p>
          </div>
        ))
      ) : (
        <p className="no-comments">لا توجد تعليقات حتى الآن.</p>
      )}
    </div>
            </ModalContent>
          </Modal>
        )}
       <a href="https://docs.google.com/forms/d/e/1FAIpQLSe-nOCdXdcRnnplXVhPyXLFemXZdMalLsIrRwepHJ8m6Vx_Zw/viewform?fbzx=5748064710820425051" target="_blank">
  <button>لإضافة استطلاع عن احدى العيادات </button>
</a></Wrapper>
      
    </Container>
  );
}

export default App;
