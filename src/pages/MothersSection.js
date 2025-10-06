import React, { useState } from "react";
import axios from "axios";
import { FaPen } from "react-icons/fa";

const AdminChildrenPage = () => {
  const [searchInput, setSearchInput] = useState("");
  const [MomData, setMomData] = useState(null);
  const [editingField, setEditingField] = useState(null);
  const [editingValue, setEditingValue] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [momId, setMomId] = useState('');
const [email, setEmail] = useState('');
const [birthDate, setBirthDate] = useState('');
const [childrenCount, setChildrenCount] = useState('');
const [husbandName, setHusbandName] = useState('');
const [husbandId, setHusbandId] = useState('');
const [address, setAddress] = useState('');
const [contactNumber, setContactNumber] = useState('');
const [password, setPassword] = useState('');
const [isAddingMother, setIsAddingMother] = useState(false);
 const [name, setName] = useState("");
 const [bloodType, setBloodType] = useState("");




  const handleSearch = async () => {
    try {
      setError("");
      setMomData(null);
      setSuccessMessage("");
  
      if (!isNaN(searchInput)) {
        const response = await axios.get(`http://localhost:8888/APIS/mother/${searchInput}`);
        if (response.data && response.data.momId) {
          setMomData(response.data); 
        } else {
          setError("الأم غير موجودة");
        }
      } else {
        setError("يرجى إدخال رقم هوية صالح");
      }
    } catch (err) {
      setError("حدث خطأ أثناء البحث. تأكد من المعلومات.");
    }
  };
  
  const handleSave = async (field) => {
    try {
      const updatedData = { [field]: editingValue };
      const response = await axios.post("http://localhost:8888/APIS/update-registration", {
        momId: MomData.momId,
        updatedData,
      });
  
      if (response.status === 200) {
        setSuccessMessage("تم تحديث البيانات بنجاح!");
        setMomData((prevData) => ({
          ...prevData,
          [field]: editingValue,
        }));
        setEditingField(null); 
        setEditingValue("");
      } else {
        setError("حدث خطأ أثناء التحديث. حاول مرة أخرى.");
      }
    } catch (err) {
      setError("حدث خطأ أثناء التحديث. تأكد من الاتصال.");
    }
  };
  

  const handleEdit = (field, value) => {
    setEditingField(field);
    setEditingValue(value);
  };
  

  const handleAddMother = async () => {
    console.log("Data being sent:", {
        momId: momId,
      email: email,
      password: password,
      name: name,
      birthDate: birthDate,
      bloodType: bloodType,
      childrenCount: childrenCount,
      husbandName: husbandName,
      husbandId: husbandId,
      address: address,
      contactNumber: contactNumber,
    });
  
    if (!momId || !email || !name || !birthDate || !bloodType || !childrenCount || !husbandName || !husbandId || !address || !contactNumber || childrenCount <= 0) {
      setError("جميع الحقول مطلوبة ويجب أن تكون القيم صحيحة.");
      return;
    }
  
    try {
      const response = await axios.post("http://localhost:8888/APIS/add-registration", {
        momId: momId,
      email: email,
      password: password,
      name: name,
      birthDate: birthDate,
      bloodType: bloodType,
      childrenCount: childrenCount,
      husbandName: husbandName,
      husbandId: husbandId,
      address: address,
      contactNumber: contactNumber,
      });
  
      console.log("response.data.message", response.data.message);
      if (response.data.message) {
        setSuccessMessage("تمت اضافة الام بنجاح");
        setIsAddingMother(false);
      }
    } catch (err) {
      setError("حدث خطأ أثناء إضافة الأم. حاول مرة أخرى.");
    }
  };
  

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" ,direction: "rtl"   }}>
       <svg
        width="100%"
        height="140"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="curve"
      >
        <path
          d="M0,50 C25,0 75,100 100,50 L100,0 L0,0 Z"
          fill="#7494ec"
        />
      </svg>  <h1>صفحة الامهات </h1>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder=" رقم هوية الام"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          style={{
            width: "300px",
            padding: "10px",
            marginRight: "10px",
            borderRadius: "5px",
            border: "1px solid #ddd",
          }}
        />


<div>
        <button

          onClick={() => {
            setIsAddingMother(false);
            handleSearch()
        }}
          style={{
            padding: "10px 15px",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          بحث
        </button>
       
        <button
  onClick={() => {
    setIsAddingMother(true); 
    setMomData(null); 
  }}
  style={{
    padding: "10px 15px",
    backgroundColor: "#28a745",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  }}
>
  إضافة ام
</button>

      </div>

      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {successMessage && <p style={{ color: "green" }}>{successMessage}</p>}
{isAddingMother && (
  <div
    style={{
      display: "flex",
      gap: "10px",
    }}
  >
    <div
      style={{
        flex: 1,
        border: "1px solid #ddd",
        width: "250px",
        borderRadius: "10px",
        padding: "15px",
        backgroundColor: "#fff",
        direction: "rtl",
        textAlign: "right",
      }}
    >
      <div>
        <label>رقم هوية الأم:</label>
        <input
          type="text"
          value={momId}
          onChange={(e) => setMomId(e.target.value)}
          style={{ padding: "5px", width: "90%", marginBottom: "10px" }}
        />
      </div>
      <div>
        <label>البريد الإلكتروني:</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ padding: "5px", width: "90%", marginBottom: "10px" }}
        />
      </div>
      <div>
        <label>اسم الأم:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: "5px", width: "90%", marginBottom: "10px" }}
        />
      </div>
      <div>
        <label> كلمة المرور :</label>
        <input
          type="text"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ padding: "5px", width: "90%", marginBottom: "10px" }}
        />
      </div>
     
      <div>
        <label>عدد الأطفال:</label>
        <input
          type="number"
          value={childrenCount}
          onChange={(e) => setChildrenCount(e.target.value)}
          style={{ padding: "5px", width: "90%", marginBottom: "10px" }}
        />
      </div> <div>
        <label>زمرة الدم:</label>
        <select
          value={bloodType}
          onChange={(e) => setBloodType(e.target.value)}
          style={{ padding: "5px", width: "90%", marginBottom: "10px" }}
        >
          <option value="">اختر فصيلة الدم</option>
          <option value="A+">A+</option>
          <option value="A-">A-</option>
          <option value="B+">B+</option>
          <option value="B-">B-</option>
          <option value="O+">O+</option>
          <option value="O-">O-</option>
          <option value="AB+">AB+</option>
          <option value="AB-">AB-</option>
        </select>
      </div>
    </div>

    <div
      style={{
        flex: 1,
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "15px",
        backgroundColor: "#fff",
        direction: "rtl",
        textAlign: "right",
      }}
    >
      <div>
        <label>اسم الزوج:</label>
        <input
          type="text"
          value={husbandName}
          onChange={(e) => setHusbandName(e.target.value)}
          style={{ padding: "5px", width: "90%", marginBottom: "10px" }}
        />
      </div>
      <div>
        <label>تاريخ الميلاد:</label>
        <input
          type="date"
          value={birthDate}
          onChange={(e) => setBirthDate(e.target.value)}
          style={{ padding: "5px", width: "90%", marginBottom: "10px" }}
        />
      </div> <div>
        <label>رقم هوية الزوج:</label>
        <input
          type="text"
          value={husbandId}
          onChange={(e) => setHusbandId(e.target.value)}
          style={{ padding: "5px", width: "90%", marginBottom: "10px" }}
        />
      </div>
      <div>
        <label>العنوان:</label>
        <input
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          style={{ padding: "5px", width: "90%", marginBottom: "10px" }}
        />
      </div>
      <div>
        <label>رقم الهاتف:</label>
        <input
          type="text"
          value={contactNumber}
          onChange={(e) => setContactNumber(e.target.value)}
          style={{ padding: "5px", width: "90%", marginBottom: "10px" }}
        />
      </div>
    </div>
  </div>
)}
{isAddingMother && (
  <div style={{ marginTop: "20px" }}>
    <button
      onClick={handleAddMother}
      style={{
        padding: "10px 15px",
        color: "#fff",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
      }}
    >
      حفظ
    </button>
  </div>
)}

{MomData && (
  <div
    style={{
      marginTop: "20px",
      padding: "20px",
      border: "1px solid #ddd",
      borderRadius: "10px",
      backgroundColor: "#f9f9f9",
      maxWidth:"300px",
      width:"300px"
    }}
  >
    <h2>بيانات الأم</h2>
    {[
      { field: "name", label: "اسم الأم" },
      { field: "birthDate", label: "تاريخ الميلاد" },
      { field: "bloodType", label: "زمرة الدم" },
      { field: "childrenCount", label: "عدد الأطفال" },
      { field: "husbandName", label: "اسم الزوج" },
      { field: "husbandId", label: "رقم هوية الزوج" },
      { field: "address", label: "العنوان" },
      { field: "contactNumber", label: "رقم الهاتف" }
    ].map(({ field, label }) => (
      <div key={field} style={{ marginBottom: "10px" }}>
        <strong>{label}: </strong>
        <span>
          {editingField === field ? (
            <>
              <input
                type={field === "birthDate" ? "date" : "text"}
                value={editingValue}
                onChange={(e) => setEditingValue(e.target.value)}
                style={{
                  padding: "5px",
                  borderRadius: "5px",
                  border: "1px solid #ddd",
                  marginRight: "10px",
                  width:"40%"
                }}
              />
              <button
                onClick={() => handleSave(field)}
                style={{
                  padding: "5px 10px",
                  color: "#fff",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                حفظ
              </button>
            </>
          ) : (
            <>
              {field === "birthDate"
                ? new Date(MomData[field]).toLocaleDateString("ar-EG")
                : MomData[field]}
              <FaPen
                onClick={() => handleEdit(field, MomData[field])}
                style={{
                  color: "#7494ec",
                  cursor: "pointer",
                  marginLeft: "10px",
                }}
              />
            </>
          )}
        </span>
      </div>
    ))}
  </div>
)}




    </div>
  );
};

export default AdminChildrenPage;
