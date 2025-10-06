import { useState } from "react";
import "./MomChatPage.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaperPlane } from '@fortawesome/free-solid-svg-icons';
import { useNavigate } from 'react-router-dom';
import IconsBar from "./Icon1";

const ChatApp = () => {
    const navigate = useNavigate();
   const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
  
    const sendMessage = async () => {
      if (input.trim() === '') return;
  
      setMessages([...messages, { text: input, sender: 'user' }]);
  
      const response = await fetch('http://localhost:8888/APIS/chatbot', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question: input }),
      });
  
      const data = await response.json();
  
      setMessages([...messages, { text: input, sender: 'user' }, { text: data.text, sender: 'bot' }]);
      setInput('');
    };
  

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
          onClick={() => navigate("/AIChat")}
        >
          تحدث مع ذكاء اصطناعي
        </button>
      </div>

      <div style={styles.content}>

      <div style={{ fontFamily: "Arial, sans-serif", width:'100%',padding: "0px", height: "95vh" }}>

     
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
         <p style={{ margin: "5px 0" }}>{msg.text}</p>
        </div>
      </div>
    )
  ))
) : (
  <p></p>
)}
        <div ref={messagesEndRef} />
      </div>

      <div style={{ display: "flex", marginTop: "20px", justifyContent: "center", gap: "10px" }}>
      <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="أرسل سؤالاً..."
        />
        <button
         onClick={sendMessage}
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
    width:'166%',
    
    marginLeft:'-43%',
    backgroundColor:'red',
    fontFamily: "Arial, sans-serif",
    height: "97vh",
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
