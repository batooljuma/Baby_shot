import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import "./MomChatPage.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaperPlane } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';
import IconsBar from "./Icon1";

const ChatApp = () => {
    const navigate = useNavigate(); 
    const [clinics, setClinics] = useState([]);
    const [selectedClinic, setSelectedClinic] = useState("");
    const [email, setEmail] = useState("");
    const [messages, setMessages] = useState([]);
    const [message, setMessage] = useState("");
  
    const messagesEndRef = useRef(null); 
  
    const getTokenData = () => {
      const token = localStorage.getItem("token"); 
      if (token) {
        try {
          const decodedToken = jwtDecode(token);
          return decodedToken; 
        } catch (error) {
          console.error("Error decoding token:", error);
        }
      }
      return null;
    };
  
    useEffect(() => {
      const tokenData = getTokenData(); 
      if (tokenData) {
        const userEmail = tokenData.email; 
        setEmail(userEmail);
      }
    }, []);
  
    useEffect(() => {
      axios
        .get("http://localhost:8888/APIS/clinics")
        .then((response) => {
          setClinics(response.data.clinics || []);
        })
        .catch((error) => console.error("Error fetching clinics:", error));
    }, []);
  
    useEffect(() => {
        if (selectedClinic && email) {
          // جلب الرسائل للعيادة المختارة
          axios
            .get(
              `http://localhost:8888/APIS/getMessages?email=${email}&clinicId=${selectedClinic}`
            )
            .then((response) => {
              const messagesArray = Object.values(response.data);
              if (messagesArray.length === 0) {
                setMessages([{ message: "لا يوجد محادثة بعد، ابدأ بالمحادثة" }]); 
              } else {
                setMessages(messagesArray || []);
              }
            })
            .catch((error) => {
              console.error("Error fetching messages:", error);
              setMessages([{ message: "لا يوجد رسائل بعد " }]); 
            });
        }
      }, [selectedClinic, email]);
      
      
    const handleSendMessage = () => {
      if (!email || !message.trim()) {
        alert("Please select an email and enter a message.");
        return;
      }
      axios
        .post("http://localhost:8888/APIS/sendMessageWithStatus", {
          email,
          clinicId: selectedClinic,
          message,
          sender: "mom",
        })
        .then(() => {
          setMessages((prevMessages) => [
            ...prevMessages,
            { message, sender: "mom" }
          ]);
          setMessage("");
        })
        .catch((error) => {
          console.error("Error sending message:", error);
          alert("Error sending message!");
        });
    };
  
    useEffect(() => {
      const interval = setInterval(() => {
        if (selectedClinic && email) {
          axios
            .get(
              `http://localhost:8888/APIS/getMessages?email=${email}&clinicId=${selectedClinic}`
            )
            .then((response) => {
              const messagesArray = Object.values(response.data);
              setMessages(messagesArray || []);
            })
            .catch((error) => console.error("Error fetching messages:", error));
        }
      }, 1000);
  
      return () => clearInterval(interval); 
    }, [selectedClinic, email]);
  
    useEffect(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);
  

  return (
    <div style={styles.container}>
           <IconsBar />
      <div style={styles.sidebar}>

       <button
          style={ styles.button}
          onClick={() => navigate('/MomChatPage')}
        >
        تحدث مع العيادة
        </button>
        <button
          style={ styles.button}
          onClick={() =>  navigate('/ChatGroup')}
        >
         تحدث مع مجموعة امهات 
        </button>
        <button
          style={ styles.button}
          onClick={() => navigate("/ChatbotAI")}
        >
          للردود التلقائية السريعة
        </button>
      </div>

      <div style={styles.content}>


      <div style={{ fontFamily: "Arial, sans-serif", width:'100%',padding: "0px", height: "95vh" }}>

      <div style={{ marginBottom: "20px", textAlign: "center" }}>
        <select
          value={selectedClinic}
          onChange={(e) => setSelectedClinic(e.target.value)}
          style={{ marginRight: "10px", borderRadius: "5px" }}
          className="margg"
        >
          <option value=""> اختر عيادة</option>
          {clinics.map((clinic) => (
            <option key={clinic.clinic_id} value={clinic.clinic_id}>
              {clinic.name}
            </option>
          ))}
        </select>
      </div>

      <div style={{
        display: "flex",
        flexDirection: "column",
        maxWidth: "90%",
        margin: "0 auto",
        height: "73vh",
        overflowY: "scroll",
        padding: "10px",
        background: "linear-gradient(90deg, #e2e2e2, #c9d6ff)",
        backgroundPosition: "center", 
        borderRadius: "10px",
        boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
      }}>
        {messages.length ? (
          messages.map((msg, index) => (
            <div key={index} style={{
              display: "flex",
              justifyContent: msg.sender === "mom" ? "flex-end" : "flex-start",
            }}>
              <p style={{
                backgroundColor: "white",
                color: msg.sender === "mom" ? "white" : "#7494ec",
                backgroundColor: msg.sender === "mom" ? "#7494ec" : "white",

                padding: "12px 18px",
                borderRadius: "20px",
                boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
                maxWidth: "70%",
                wordWrap: "break-word",
                margin: "5px",
              }}>
                {msg.message}
              </p>
            </div>
          ))
        ) : (
          <p>لا يوجد محادثة بعد ، ابدأ بالمحادثة </p>
        )}
        <div ref={messagesEndRef} /> 
      </div>

      <div style={{ display: "flex", marginTop: "20px", justifyContent: "center", gap: "10px" }}>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="اكتب رسالتك هنا "
          style={{
            width: "60%",
            padding: "12px",
            borderRadius: "10px",
            border: "1px solid #ddd",
            resize: "none",
            height:'20px'
          }}
        />
        <button
          onClick={handleSendMessage}
          style={{
            backgroundColor: "#7494ec",
            color: "white",
            padding: "12px 20px",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            fontSize: "16px",
            height:'45px',
          }}
        >
                    <FontAwesomeIcon icon={faPaperPlane} size="x"  />

        </button>
      </div>
    </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    width:'160%',
    marginLeft:'-5%',
    backgroundColor:'red',
    fontFamily: "Arial, sans-serif",
    height: "97vh",
    width:"97vh",
    maxWidth:"97vh",
  },
  sidebar: {
    display: "flex",
    flexDirection: "column",
    width: "200px",
    backgroundColor: "#f8f8f8",
    borderRight: "1px solid #ccc",
    padding: "10px 0",
    alignItems: "center",
    justifyContent: "center",
  },
  button: {
    padding: "10px",
    margin: "5px 0",
    border: "1px solid #ccc",
    borderRadius: "5px",
    cursor: "pointer",
    width: "170px",
    textAlign: "center",
  },
  activeButton: {
    padding: "10px",
    margin: "5px 0",
    backgroundColor: "#7494ec",
    color: "white",
    border: "1px solid #7494ec",
    borderRadius: "5px",
    cursor: "pointer",
    width: "170px",
    textAlign: "center",
  },
  content: {
    flex: 1,
    padding: "20px",
    backgroundColor: "#f9f9f9",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    
  },
};

export default ChatApp;
