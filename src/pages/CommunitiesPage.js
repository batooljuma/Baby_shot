import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; 
import { jwtDecode } from 'jwt-decode';
const CommunitiesPage = () => {
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]); 
    const [selectedCategory, setSelectedCategory] = useState({}); 
    const [newCategory, setNewCategory] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [messages, setMessages] = useState([]);
    const [message, setMessage] = useState("");
    const messagesEndRef = useRef(null);
    const [email, setEmail] = useState(""); 
    const [isJoined, setIsJoined] = useState(false);  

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
        .get("http://localhost:8888/APIS/getCategories")
        .then((response) => {
          const categoriesWithId = Object.keys(response.data).map(id => ({
            id,
            name: response.data[id].name,
          }));
          setCategories(categoriesWithId);
        })
        .catch((error) => {
          console.error("Error fetching categories:", error);
        });
    }, []);
  
    const handleAddCategory = () => {
      if (newCategory.trim()) {
        axios
          .post("http://localhost:8888/APIS/addCategory", { category: newCategory })
          .then((response) => {
            setShowModal(false);
            setNewCategory("");
            alert("تم إضافة الفئة بنجاح");
            setCategories(prevCategories => [
              ...prevCategories,
              { name: newCategory, id: response.data.id } 
            ]);
          })
          .catch((error) => {
            console.error("Error adding category:", error);
            alert("فشل في إضافة الفئة!");
          });
      } else {
        alert("يرجى إدخال اسم الفئة.");
      }
    };
    const handleJoinCategory = () => {
        if (selectedCategory.id) {
          axios
            .post("http://localhost:8888/APIS/joinCategory", {
              category: selectedCategory.id,
              userEmail: email,
            })
            .then((response) => {
              setIsJoined(true); 
              fetchMessages(); 
              alert("تم الانضمام إلى الفئة بنجاح");
            })
            .catch((error) => {
              console.error("Error joining category:", error);
              alert("فشل في الانضمام إلى الفئة");
            });
        } else {
          alert("يرجى اختيار فئة للانضمام إليها");
        }
      };
    
  
    const handleSendMessage = () => {
      if (message.trim()) {
        axios
          .post("http://localhost:8888/APIS/sendMessage", { message, email, selectedCategory })
          .then((response) => {
            setMessages(prevMessages => [
              ...prevMessages,
              { sender: email, message, timestamp: new Date().toLocaleString() }
            ]);
            setMessage(""); 
          })
          .catch((error) => {
            console.error("Error sending message:", error);
            alert("فشل في إرسال الرسالة");
          });
      } else {
        alert("يرجى كتابة رسالة قبل الإرسال");
      }
    };
    const fetchMessages = () => {
        if (selectedCategory.id) {
          axios
            .get(`http://localhost:8888/APIS/getMessages/${selectedCategory.id}`)
            .then((response) => {
              setMessages(response.data);
            })
            .catch((error) => {
              console.error("Error fetching messages:", error);
            });
        }
      };
    return (
      <div style={styles.container}>
        <div style={styles.sidebar}>
          <button
            style={styles.button}
            onClick={() => navigate('/MomChatPage')}
          >
            تحدث مع العيادة
          </button>
          <button
            style={styles.button}
            onClick={() => navigate('/ChatGroup')}
          >
            تحدث مع مجموعة امهات
          </button>
          <button
            style={styles.button}
            onClick={() => navigate("/ChatbotAI")}
          >
            للردود التلقائية السريعة
          </button>
        </div>
  
        <div style={styles.content}>
          <div style={{ fontFamily: "Arial, sans-serif", width: '100%', padding: "0px", height: "95vh" }}>
            <div style={{ marginBottom: "20px", textAlign: "center" }}>
              <select
                className="margg"
                value={selectedCategory.id || ""}
                onChange={(e) => {
                  const selectedCategory = categories.find(category => category.id === e.target.value);
                  setSelectedCategory(selectedCategory);
                }}
                style={{ padding: "10px", borderRadius: "5px", width: "200px" }}
              >
                <option value="">اختر فئة</option>
                {categories.map((category, index) => (
                  <option key={index} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
              <button onClick={() => setShowModal(true)} style={styles.button}>إضافة فئة جديدة</button>
            </div>
  
            {showModal && (
              <div className="modal">
                <div className="modal-content">
                  <h2>إضافة فئة جديدة</h2>
                  <input
                    type="text"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    placeholder="أدخل اسم الفئة"
                  />
                  <button onClick={handleAddCategory}>إضافة</button>
                  <button onClick={() => setShowModal(false)}>إغلاق</button>
                </div>
              </div>
            )}
  
            <div style={{ marginTop: "20px", textAlign: "center" }}>
              <button style={styles.button} onClick={handleJoinCategory}>انضم إلى الفئة</button>
            </div>




            {isJoined && (
            <div>
              <h3>المحادثات:</h3>
              <div style={{ maxHeight: '300px', overflowY: 'scroll' }}>
                {messages.map((msg, index) => (
                  <div key={index}>
                    <p><strong>{msg.sender}:</strong> {msg.message}</p>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="أدخل رسالتك هنا"
                style={{ width: '100%', height: '100px' }}
              />
              <button style={styles.button} onClick={handleSendMessage}>
                إرسال
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
    container: {
      display: "flex",
      width:'160%',
      marginLeft:'-40%',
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
  export default CommunitiesPage;
