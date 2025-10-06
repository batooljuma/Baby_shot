import React, { useState } from "react";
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
        <button style={styles.button} onClick={() => navigate('/MomChatPage')}>
          تحدث مع العيادة
        </button>
        <button style={styles.button} onClick={() => navigate('/ChatGroup')}>
          تحدث مع مجموعة أمهات
        </button>
        <button
          style={ styles.button}
          onClick={() => navigate("/ChatbotAI")}
        >
          للردود التلقائية السريعة
        </button>
      </div>

      <div style={styles.content}>
              <h2 style={{ textAlign: "center" }}>للردود التلقائية الفورية  </h2>

        <div style={styles.chatWindow}>
          {messages.length ? (
            messages.map((msg, index) => (
              <div
                key={index}
                style={{
                  ...styles.message,
                  backgroundColor: msg.sender === 'user' ? '#7494ec' : '#ffffff',
                  color: msg.sender === 'user' ? '#ffffff' : '#7494ec',
                  alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                }}
              >
                {msg.text}
              </div>
            ))
          ) : (
            <p style={styles.placeholder}>ابدأ المحادثة الآن!</p>
          )}
        </div>

        <div style={styles.inputContainer}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="أرسل سؤالاً..."
            style={styles.input}
          />
          <button onClick={sendMessage} style={styles.sendButton}>
            <FontAwesomeIcon icon={faPaperPlane} />
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    width:"800px",
    
    marginLeft:"-6.5%",
    display: "flex",
    height: "97vh",
    fontFamily: "Arial, sans-serif",
  },
  sidebar: {
    width: "200px",
    backgroundColor: "#f8f8f8",
    borderRight: "1px solid #ccc",
    padding: "5px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    paddingTop:"35%",
    gap: "5px",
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
  content: {
    flex: 1,
  
    display: "flex",
    padding: "20px",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: "20px",
    backgroundColor: "#f9f9f9",
  },
  chatWindow: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    padding: "10px",
    background: "linear-gradient(90deg, #e2e2e2, #c9d6ff)",
    borderRadius: "10px",
    overflowY: "auto",
    boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
  },
  message: {
    padding: "12px 18px",
    borderRadius: "20px",
    maxWidth: "70%",
    wordWrap: "break-word",
  },
  inputContainer: {
    display: "flex",
    gap: "10px",
    marginTop: "10px",
  },
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "10px",
    border: "1px solid #ccc",
  },
  sendButton: {
    padding: "10px",
    backgroundColor: "#7494ec",
    color: "white",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
  },
  placeholder: {
    color: "#888",
    textAlign: "center",
    marginTop: "20px",
  },
};

export default ChatApp;
