import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import "./MomChatPage.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaperPlane } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';
import IconsBar from "./Icon1";
import { FaUser ,FaReply } from 'react-icons/fa';

const ChatApp = () => {
    const navigate = useNavigate(); 
    const [ageGroups] = useState(["حديث الولادة", "شهر", "شهرين", "اربعة شهور", "ستة شهور", "سنة","سنة ونصف ","ستة سنين","خمسة عشر سنة"]);
    const [selectedAgeGroup, setSelectedAgeGroup] = useState("");
    const [messages, setMessages] = useState([]);
    const [message, setMessage] = useState("");
    const messagesEndRef = useRef(null);
    const [email, setEmail] = useState(""); 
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
      if (selectedAgeGroup) {
        setMessages([]);
        const fetchMessages = () => {
          axios
            .get(`http://localhost:8888/APIS/getMessagesbyage?ageGroup=${selectedAgeGroup}`)
            .then((response) => {
              const messagesArray = Object.values(response.data || {}).map((msg) => ({
                ...msg,
                timestamp: new Date(parseInt(msg.timestamp)).toLocaleString(),
              }));
              console.log("messagesArray", messagesArray);
              setMessages(messagesArray);
            })
            .catch((error) => console.error("Error fetching messages:", error));
        };
  
        fetchMessages();
  
        const intervalId = setInterval(fetchMessages, 5000);
        return () => clearInterval(intervalId);
      }
    }, [selectedAgeGroup]);
  
    const handleSendMessage = () => {
      if (!selectedAgeGroup || !message.trim()) {
        alert("يرجى اختيار فئة عمرية وكتابة رسالة.");
        return;
      }
  
      const newMessage = {
        ageGroup: selectedAgeGroup,
        message,
        sender: email, 
      };
  
      axios
        .post("http://localhost:8888/APIS/sendMessagebyage", newMessage, {
          headers: {
            "Content-Type": "application/json",
          },
        })
        .then((response) => {
          if (response.data === "Message sent successfully!") {
            setMessages((prevMessages) => [
              ...prevMessages,
              { ...newMessage, timestamp: new Date().toLocaleString() },
            ]);
            setMessage("");
            messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
          } else {
            alert("فشل في إرسال الرسالة! الرد غير متوقع من الخادم.");
          }
        })
        .catch((error) => {
          console.error("Error sending message:", error);
          alert("خطأ في إرسال الرسالة!");
        });
    };
  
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
          className="margg"
          value={selectedAgeGroup}
          onChange={(e) => setSelectedAgeGroup(e.target.value)}
          style={{ padding: "10px", borderRadius: "5px", width: "200px" }}
        >
          <option value="">اختر فئة عمرية</option>
          {ageGroups.map((group) => (
            <option key={group} value={group}>
              {group}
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
        borderRadius: "10px",
        boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
      }}>
     {messages.length ? (
  messages.map((msg, index) => (
    (msg.sender !== "mom" && msg.sender !== "clinic") && (
      <div key={index} style={{
        display: "flex",
        justifyContent: msg.sender === email ? "flex-end" : "flex-start",
      }}>
        <div style={{
          backgroundColor: msg.sender === email ? "#7494ec" : "#f0f4f8",
          color: msg.sender === email ? "white" : "#000",
          padding: "12px 18px",
          borderRadius: "20px",
          boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
          maxWidth: "70%",
          wordWrap: "break-word",
          margin: "5px",
        }}>
          {msg.sender !== email && (
            <span style={{ fontSize: "12px", color: "#888" }}>{msg.sender}</span>
          )}
          <p style={{ margin: "5px 0" }}>{msg.message}</p>
          <span style={{ fontSize: "10px", color: "#888" }}>{msg.timestamp}</span>

          


        </div>
        
        <button className={styles.replyButton} style={{ backgroundColor: 'transparent', border: 'none', boxShadow: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
  <span style={{ color: '#7494ec', marginRight: '8px' }}>رد</span>
  <FaReply style={{ transform: 'rotate(180deg)', color: '#7494ec', fontSize: '16px' }} />
</button>

      </div>
    )
  ))
) : (
  <p style={{ textAlign: "center", color: "#888" }}>
    {selectedAgeGroup ? "لا يوجد رسائل لهذه الفئة العمرية." : "اختر فئة عمرية لعرض الرسائل."}
  </p>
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
            height:"15px"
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
