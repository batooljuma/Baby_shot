import  { useState, useEffect, useRef } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {faPaperPlane } from '@fortawesome/free-solid-svg-icons';
import "./ClinicChatPage.css"; import { MdFamilyRestroom } from "react-icons/md";

function ClinicChatPage() {
  const [emails, setEmails] = useState([]);
  const [clinics, setClinics] = useState([]);
  const [selectedEmail, setSelectedEmail] = useState("");
  const [selectedClinic, setSelectedClinic] = useState(null);
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");

  const messagesEndRef = useRef(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      console.error("Token not found.");
      return;
    }

    try {
      const decodedToken = jwtDecode(token);
      const clinicId = decodedToken.clinic_id;
      
      setSelectedClinic(clinicId);
    } catch (error) {
      console.error("Error decoding token:", error);
    }
  }, []);

  useEffect(() => {
    axios
      .get("http://localhost:8888/APIS/showAllemails")
      .then((response) => {
        setEmails(response.data.email || []);
      })
      .catch((error) => console.error("Error fetching emails:", error));

    axios
      .get("http://localhost:8888/APIS/clinics")
      .then((response) => {
        setClinics(response.data.clinics || []);
      })
      .catch((error) => console.error("Error fetching clinics:", error));
  }, []);

  useEffect(() => {
    if (selectedEmail && selectedClinic) {
      const fetchMessages = () => {
        axios
          .get(
            `http://localhost:8888/APIS/getMessages?email=${selectedEmail}&clinicId=${selectedClinic}`
          )
          .then((response) => {
            const messagesArray = Object.values(response.data);
            if (messagesArray.length === 0) {
              setMessages([{ message: "ليس لديكم مسجات بعد، ابدأ بالمحادثة" }]);
            } else {
              setMessages(messagesArray || []);
            }
          })
          .catch((error) => {
            if (error.response && error.response.status === 404) {
              setMessages([{ message: "No messages found" }]);
            } else {
              console.error("Error fetching messages:", error);
            }
          });
      };

      fetchMessages(); 
      const intervalId = setInterval(fetchMessages, 1000);

      return () => clearInterval(intervalId); 
    }
  }, [selectedEmail, selectedClinic]);

  const handleSendMessage = () => {
    if (!selectedEmail || !message.trim()) {
      alert("Please select an email and enter a message.");
      return;
    }

    axios
      .post("http://localhost:8888/APIS/sendMessage", {
        email: selectedEmail,
        clinicId: selectedClinic,
        message,
        sender: "clinic",
      })
      .then(() => {
        setMessages((prevMessages) => [
          ...prevMessages,
          { message, sender: "clinic" }
        ]);
        setMessage(""); 
        setTimeout(() => {
          messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      })
      .catch((error) => {
        console.error("Error sending message:", error);
        alert("Error sending message!");
      });
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (


    <div>

<div className="Chat_container" style={{position:"absolute",marginLeft:"50%",marginTop:"10%",borderRadius: "12px", marginBottom: "20px", display: "flex", justifyContent: "center", gap: "20px" }}>
       
        
      

<div style={{position:"absolute", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <h2 style={{ textAlign: "center" }}>المحادثة مع الامهات</h2> 
          {emails.map((email) => (
            <button
              key={email.email}
              onClick={() => setSelectedEmail(email.email)}
              style={{
                padding: "10px",
                borderRadius: "5px",
                marginBottom: "10px",
                backgroundColor: "#7494ec",
                color: "white",
                cursor: "pointer",
                width: "200px",
                transition: "background-color 0.3s",
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = "#5b7bd3"}
              onMouseLeave={(e) => e.target.style.backgroundColor = "#7494ec"}
            >
              {email.email}
            </button>
          ))}
        </div>

        </div>
    
    <div className="chatting"style={{ fontFamily: "Arial, sans-serif", 
      
         }}>
     
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          Width: "1500px",
          margin: "15px",
          height: "85vh",
          overflowY: "scroll",
          padding: "10px",
          backgroundColor: "white",
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderRadius: "10px",
          boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
        }}
      >
    {messages.length ? (
  messages.map((msg, index) => (
    <div
      key={index}
      style={{
        display: "flex",
        justifyContent: msg.sender === "clinic" ? "flex-end" : "flex-start",
        alignItems: "center", 
        gap: "10px", 
      }}
    >
      {msg.sender === "mom" && (
        <MdFamilyRestroom  style={{ color: "#7494ec", fontSize: "24px" }} />
      )}
      <p
        style={{
          backgroundColor: msg.sender === "mom" ? "#c9d6ff" : "#7494ec",
          color: msg.sender === "mom" ? "black" : "white",
          padding: "12px 18px",
          borderRadius: "20px",
          boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
          maxWidth: "70%",
          wordWrap: "break-word",
          margin: "5px",
        }}
      >
        {msg.message}
      </p>
    </div>
  ))
) : (
  <p>لا يوجد محادثة بعد، ابدأ بالمحادثة</p>
)}

        <div ref={messagesEndRef}></div>
      </div>

      <div style={{ display: "flex", marginTop: "-10px", justifyContent: "center", gap: "10px" }}>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="اكتب رسالتك هنا"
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
                   marginTop: "-1px",
                   cursor: "pointer",
                   fontSize: "16px",
                   height:'45px',
                 }}
               >
                           <FontAwesomeIcon icon={faPaperPlane} size="x"  />
       
               </button>
      </div>
    </div></div>
  );
}

export default ClinicChatPage;
