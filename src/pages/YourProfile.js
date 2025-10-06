import React, { useState, useEffect } from "react";
import "./YourProfile.css";
import { FaPencilAlt } from "react-icons/fa";
import { jwtDecode } from "jwt-decode";
import axios from "axios";
import Modal from "react-modal";
import default_user from '../images/default_user.png';
Modal.setAppElement('#root');

const UserProfile = () => {
const [isPasswordModalVisible, setIsPasswordModalVisible] = useState(false);
const [currentPassword, setCurrentPassword] = useState("");
const [newPassword, setNewPassword] = useState("");

  const [image, setImage] = useState(null);
  const [token, setToken] = useState(null);
  const [email, setEmail] = useState("");
  const [parentId, setParentId] = useState("");
  const [parentData, setParentData] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [modalText, setModalText] = useState("");
  const [fieldToEdit, setFieldToEdit] = useState("");
  const [newValue, setNewValue] = useState("");

  const loadImage = (email) => {
    const savedImage = localStorage.getItem(`userProfileImage_${email}`);
    if (savedImage) {
      setImage(savedImage);
    } else {
      setImage(default_user);
    }
  };

  useEffect(() => {
    loadToken();
  }, []);

  const loadToken = async () => {
    const storedToken = localStorage.getItem("token");
    if (storedToken) {
      const decodedToken = jwtDecode(storedToken);
      setToken(decodedToken);
      setEmail(decodedToken.email);
      setParentId(decodedToken.id);
      loadImage(decodedToken.email); 
    }
  };

  const fetchParentData = async () => {
    try {
      const response = await axios.get(`http://localhost:8888/APIS/user-profile/${parentId}`);
      setParentData(response.data);
    } catch (error) {
      console.error("Error fetching parent data:", error);
    }
  };

  useEffect(() => {
    if (parentId) {
      fetchParentData();
    }
  }, [parentId]);

  const pickImage = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImage(reader.result);
        if (email) {
          localStorage.setItem(`userProfileImage_${email}`, reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEdit = (field) => {
    const fieldLabel = field === "address" ? "العنوان" : "رقم الهاتف";
    setFieldToEdit(field);
    setModalText(`أدخل ${fieldLabel} الجديد:`);
    setIsModalVisible(true);
  };

  const handleSubmitEdit = async () => {
    if (newValue.trim()) {
      try {
        const updatedData =
          fieldToEdit === "address"
            ? { newAddress: newValue }
            : { newContactNumber: newValue };

        await axios.put(
          `http://localhost:8888/APIS/user-profile/update-${fieldToEdit}/${parentId}`,
          updatedData
        );

        alert("تم التعديل بنجاح");
        fetchParentData();
        setIsModalVisible(false);
        setNewValue("");
      } catch (error) {
        alert("حدث خطأ أثناء التعديل");
      }
    } else {
      alert("الرجاء إدخال قيمة صحيحة");
    }
  };

  if (!token) {
    return <div>جاري تحميل التوكين...</div>;
  }

const handleChangePassword = async () => {
  if (!email || !currentPassword || !newPassword) {
    alert("الرجاء إدخال جميع الحقول");
    return;
  }

  try {
    const response = await axios.put("http://localhost:8888/APIS/change-password", {
      email, 
      currentPassword, 
      newPassword,
    });

    if (response.status === 200) {






      alert("تم تغيير كلمة المرور بنجاح");
      setCurrentPassword(""); 
      setNewPassword("");     
      setIsPasswordModalVisible(false);  
    }
  } catch (error) {
    console.error("Error changing password:", error);
    alert(error.response?.data?.message || "حدث خطأ أثناء تغيير كلمة المرور");
  }
};


  return (
    <div className="containerq">
      <svg
        width="100%"
        height="300"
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
  
      <div className="headerq">
        <div className="image-container">
          <img
            src={image || "/images/default_user.png"}
            alt="Profile"
            className="profile-image"
          />
          <label className="edit-icon1">
            <FaPencilAlt size={20} />
            <input
              type="file"
              accept="image/*"
              onChange={pickImage}
              style={{ display: "none" }}
            />
          </label>
        </div>
        <h1 className="user-name">اهلاً {parentData?.name || "جاري تحميل البيانات..."}</h1>
        <p className="user-info">بريدك الإلكتروني: {email}</p>
      </div>
  
      <div className="details-container">
        {parentData && (
          <>
            <div className="info-row">
              <span className="parent-info-title">رقم هوية الأم:</span>
              <span className="parent-info">{parentData.momId}</span>
            </div>
            <div className="info-row">
              <span className="parent-info-title">تاريخ الميلاد:</span>
              <span className="parent-info">
                {new Date(parentData.birthDate).toLocaleDateString()}
              </span>
            </div>
            <div className="info-row">
              <span className="parent-info-title">فصيلة الدم:</span>
              <span className="parent-info">{parentData.bloodType}</span>
            </div>
            <div className="info-row">
              <span className="parent-info-title">رقم الهاتف:</span>
              <span className="parent-info">{parentData.contactNumber}</span>
              <FaPencilAlt
                name="FaPencilAlt"
                size={20}
                className="edit-icon2"
                onClick={() => handleEdit("contact")}
              />
            </div>
            <div className="info-row">
              <span className="parent-info-title">العنوان:</span>
              <span className="parent-info">{parentData.address}</span>
              <FaPencilAlt
                name="FaPencilAlt"
                size={20}
                className="edit-icon3"
                onClick={() => handleEdit("address")}
              />
            </div>




        
<div className="info-row">
  <span className="parent-info-title">تغيير كلمة المرور</span>
  <FaPencilAlt
    name="FaPencilAlt"
    size={20}
    className="edit-icon3"
    onClick={() => setIsPasswordModalVisible(true)}
  />
</div>
          </>
        )}
      </div>
  


      <Modal
  isOpen={isPasswordModalVisible}
  onRequestClose={() => setIsPasswordModalVisible(false)}
  className="modalq"
>
  <h2 className="modal-text">تغيير كلمة المرور</h2>
  <input
    className="input"
    type="password"
    value={currentPassword}
    onChange={(e) => setCurrentPassword(e.target.value)}
    placeholder="أدخل كلمة المرور الحالية"
  />
  <input
    className="input"
    type="password"
    value={newPassword}
    onChange={(e) => setNewPassword(e.target.value)}
    placeholder="أدخل كلمة المرور الجديدة"
  />
  <button className="modal-button" onClick={handleChangePassword}>
    تغيير
  </button>
</Modal>




      <Modal
        isOpen={isModalVisible}
        onRequestClose={() => setIsModalVisible(false)}
        className="modalq"
      >
        <h2 className="modal-text">{modalText}</h2>
        <input
          className="input"
          value={newValue}
          onChange={(e) => setNewValue(e.target.value)}
          placeholder="أدخل القيمة الجديدة"
        />
        <button className="modal-button" onClick={handleSubmitEdit}>
          تعديل
        </button>
      </Modal>
    </div>
  );
};

export default UserProfile;
