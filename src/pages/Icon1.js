import "./Icon.css";
import { 
    FaHome, FaCalendarAlt, FaMapMarkerAlt, FaComments, FaRobot, 
    FaUsers, FaStar, FaSignOutAlt, FaUser, FaBell, FaChild 
  } from "react-icons/fa";
  import  { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from "jwt-decode";
import {  toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import moment from 'moment';

const App = () => {
    const styles = {
        title: {
          textAlign: "center",
          color: "#333",
          marginBottom: "20px",
        },
        label: {
          fontWeight: "bold",
          color: "#555",
        },
        value: {
          color: "#333",
        },
        button: {
          padding: "10px 20px",
          fontSize: "16px",
          backgroundColor: "#7494ec",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          marginTop: "10px",
        },
        row: {
          marginBottom: "10px",
        },
        notificationsContainer: {
          position: "fixed",
          top: "0",
          right: "-400px",
          width: "350px",
          height: "100%",
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          overflowY: "auto",
          padding: "10px",
          zIndex: 1000,
          display: "flex",
          flexDirection: "column",
          borderRadius: "8px 0 0 8px",
          transition: "right 0.5s ease-in-out",
        },
        notificationsContainerVisible: {
          right: "0",
        },
        notificationItem: {
          backgroundColor: "#f9f9f9",
          margin: "10px 0",
          padding: "10px",
          borderRadius: "5px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          display: "flex",
          alignItems: "center",
          gap: "10px",
        },
        notificationIcon: {
          width: "30px",
          height: "30px",
          backgroundColor: "#7494ec",
          color: "white",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: "bold",
        },
        notificationText: {
          flex: 1,
          color: "#333",
        },
        closeButton: {
          backgroundColor: "#ff4d4d",
          color: "white",
          border: "none",
        
          cursor: "pointer",
          alignSelf: "flex-end",
        }
      };
    const [isHovered, setIsHovered] = useState(false);
  const [hoveredIcon, setHoveredIcon] = useState(null);



 const [parent, setParent] = useState({
    name: "",
    husbandName: "",
    id: "",
  });

  const [children, setChildren] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const navigate = useNavigate();

  const getTokenData = () => {
    const token = localStorage.getItem("token");
    if (token) {
      const decodedToken = jwtDecode(token);
      return decodedToken;
    }
    return null;
  };

  const fetchParentData = async () => {
    const tokenData = getTokenData();
    if (!tokenData || !tokenData.email || !tokenData.id) {
      console.error("No valid token data found");
      return;
    }

    try {
      const response = await fetch(`http://localhost:8888/APIS/getnamePerantbyemail/${tokenData.email}`);
      const data = await response.json();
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

  const fetchChildrenData = async (parentId) => {
    try {
      const response = await fetch(`http://localhost:8888/APIS/getChildrenByParentId/${parentId}`);
      const data = await response.json();
      if (data && data.users) {
        setChildren(data.users);
      }
    } catch (error) {
      console.error("Error fetching children data:", error);
    }
  };




  const fetchNotifications1 = async (parentId) => {
    try {
      const response = await fetch(`http://localhost:8888/APIS/notifications/${parentId}`);
      const data = await response.json();
      setNotifications(data);
  
      data.forEach(notification => {
        if (notification.type === "Alert"  ) {
          const fullMessage = `${notification.message} يرجى الدخول إلى الإشعارات للتأكيد أو الإلغاء.`;
          
          toast.info(fullMessage, {
            position: "bottom-left",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
          });
        }
        if (notification.type === "Alert2" ) {
          
          toast.info(notification.message, {
            position: "bottom-left",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
          });
        }
      });
    } catch (error) {
      console.error("Error fetching notifications:", error);
    }
  };
  




  useEffect(() => {
    if (parent.id) {
      fetchChildrenData(parent.id);
      fetchNotifications1(parent.id); 
    }
  }, [parent.id]);


  const fetchNotifications = async (parentId) => {
    try {
      const response = await fetch(`http://localhost:8888/APIS/notifications/${parentId}`);
      const data = await response.json();
      setNotifications(data);
    } catch (error) {
      console.error("Error fetching notifications:", error);
    }
  };

  const toggleNotifications = () => {
    if (!showNotifications) fetchNotifications(parent.id);
    setShowNotifications(!showNotifications);
  };

  useEffect(() => {
    fetchParentData();
  }, []);

  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    if (parent.id) {
      fetchChildrenData(parent.id);
    }
  }, [parent.id]);
  const [loading, setLoading] = useState(false);

  const handleConfirm = (notification) => {
    const data = notification.readed;
    console.log("readed= ", data);
  
    const readedData = JSON.parse(`{${notification.readed}}`);
  
    const child_id = readedData.child_id;
    let appointment_time = readedData.appointment_time;
    const status = readedData.status;
    const reason = readedData.reason;
    const clinic_id = readedData.clinic_id;
    const doctor_id = readedData.doctor_id || ""; 
    const parent_id = readedData.parent_id;
    const appointment_day = moment(readedData.appointment_day).format('YYYY-MM-DD');

    const requestBody1 = {
      child_id: child_id,
      appointment_day: appointment_day,
      appointment_time: appointment_time,
      status: status,
      reason: reason,
      clinic_id: clinic_id,
      doctor_id: doctor_id,
      parent_id: parent_id
    };
  
    fetch('http://localhost:8888/APIS/book-appointment', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody1),
    })
      .then(response => response.json())
      .then(result => {
        console.log("Success:", result);
                setAppointments(prevAppointments => [
          ...prevAppointments,
          result
        ]);
      })
      .catch(error => {
        console.error("Error:", error);
      });
  
    const appointmentTimeParts = appointment_time.split(':');
    let hours = parseInt(appointmentTimeParts[0], 10);
    let minutes = parseInt(appointmentTimeParts[1], 10);
      minutes -= 15;
    if (minutes < 0) {
      minutes = 60 + minutes;
      hours -= 1;
    }
  
    const newAppointmentTime = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:00`;
  
    const requestBody2 = {
      child_id: child_id,
      appointment_day: appointment_day,
      appointment_time: newAppointmentTime,
      status: status,
      reason: "طعم",
      clinic_id: clinic_id,
      doctor_id: doctor_id,
      parent_id: parent_id
    };
  
    fetch('http://localhost:8888/APIS/book-appointment', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(requestBody2),
    })
      .then(response => response.json())
      .then(result => {
        console.log("Success:", result);
        
        setAppointments(prevAppointments => [
          ...prevAppointments,
          result 
        ]);
      })
      .catch(error => {
        console.error("Error:", error);
      });
   
    fetch(`http://localhost:8888/APIS/deleteNoti/${notification.notification_id}`, {
      method: 'DELETE', 
    })
      .then(response => {
        if (response.ok) {
          console.log("Notification deleted successfully.");
          
          setNotifications(prevNotifications => 
            prevNotifications.filter(item => item.notification_id !== notification.notification_id)
          );
        } else {
          console.error("Failed to delete notification.");
        }
      })
      .catch(error => {
        console.error("Error:", error);
      });      
      
      
      
       toggleNotifications();
  };
  
    const handleCancel = (notification) => {
      fetch(`http://localhost:8888/APIS/deleteNoti/${notification.notification_id}`, {
        method: 'DELETE', 
      })
      .then(response => {
        if (response.ok) {
          console.log("Notification deleted successfully.");
               setNotifications(prevNotifications => 
            prevNotifications.filter(item => item.notification_id !== notification.notification_id)
          );
        } else {
          console.error("Failed to delete notification.");
        }
      })
      .catch(error => {
        console.error("Error:", error);
      });
    };
    
  




  const icons = [
    { className:"iconHome",id: 1, label: "الصفحة الرئيسية", icon: <FaHome /> , link: "/HomePage" },
    {className:"iconHome1", id: 2, label: "جدولة المواعيد", icon: <FaCalendarAlt />, link: "/sch" },
    { className:"iconHome2",id: 3, label: "المواقع GPS", icon: <FaMapMarkerAlt /> , link: "/GPS" },
    { className:"iconHome3", id: 4, label: "الاشعارات", icon: <FaBell />, onClick: toggleNotifications },
    {className: "iconHome4",  id: 5,   label: "الدردشة مع العيادات", icon: <FaComments />,link:"/MomChatPage"},
  { className:"iconHome5",id: 6, label: "محادثة مجموعة الامهات", icon: <FaUsers />, link: "/ChatGroup" },
  { className:"iconHome6",id: 7, label: "للردود التلقائية", icon: <FaRobot />, link: "/ChatbotAI" },
  { className:"iconHome7",id: 8, label: "تقييم العيادات", icon: <FaStar />, link: "/Rating" },
    { className:"iconHome8",id: 9, label: "معلومات اطفالك", icon: <FaChild  />, link: "/RegisterChildren" },
    { className:"iconHome9",id: 10, label: "الصفحة الشخصية", icon: <FaUser  />, link: "/YourProfile" },
    { className:"iconHome10",id: 11, label: "تسجيل خروج", icon: <FaSignOutAlt  />, link: "/" },

  ];



  return (
    <div className="apsp">
          <div
          style={{
            ...styles.notificationsContainer,
            ...(showNotifications ? styles.notificationsContainerVisible : {}),
          }}
        >
          <button style={styles.closeButton} onClick={toggleNotifications}>
            X
          </button>
          {notifications.length > 0 ? (
  notifications.map((notification, index) => (
    <div key={index} style={styles.notificationItem}>
      <div style={styles.notificationIcon}>!</div>
      <div style={styles.notificationText}>{notification.message}</div>

      {notification.type === 'Alert'  && (
        <div style={styles.notificationActions}>
          <button onClick={() => handleConfirm(notification)}>تأكيد</button>
          <button onClick={() => handleCancel(notification)}>إلغاء</button>
        </div>
      )}
    </div>
  ))
) : (
  <p style={{ color: "white", textAlign: "center" }}>لا يوجد إشعارات</p>
)}

        </div>
      
      <div
        className="main-circle"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          setHoveredIcon(null);
        }}
      >
        <FaHome />
        {isHovered && (
          <div className="extra-icons">
            {icons.map((item) => (
             <div
             key={item.id}
             className={`circle ${item.className}`}
             onMouseEnter={() => setHoveredIcon(item.id)}
             onMouseLeave={() => setHoveredIcon(null)}
             onClick={() => (item.onClick ? item.onClick() : window.location.href = item.link)}
           >
           
                {item.icon}
                {hoveredIcon === item.id && (
                  <div className="label">{item.label}</div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
