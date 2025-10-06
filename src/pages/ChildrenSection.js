import React, { useState } from "react";
import axios from "axios";
import { FaPen } from "react-icons/fa";

const AdminChildrenPage = () => {
  const [searchInput, setSearchInput] = useState("");
  const [childData, setChildData] = useState(null);
  const [editingField, setEditingField] = useState(null);
  const [editingValue, setEditingValue] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isAddingChild, setIsAddingChild] = useState(false);
  
  const [childId1, setChildId1] = useState("");
  const [parentId, setParentId] = useState("");
  const [name, setName] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [gender, setGender] = useState("");
  const [medicalConditions, setMedicalConditions] = useState("");
  const [bloodType, setBloodType] = useState("");
  const [birthWeight, setBirthWeight] = useState("");
  const [currentWeight, setCurrentWeight] = useState("");
  const [currentHeight, setCurrentHeight] = useState("");
  const [headCircumference, setHeadCircumference] = useState("");
  const [birthPlace, setBirthPlace] = useState("");
  const [birthHospital, setBirthHospital] = useState("");
  const [birthType, setBirthType] = useState("");
  const [pregnancyWeeks, setPregnancyWeeks] = useState("");
  const [birthHeight, setBirthHeight] = useState("");


  const translateFieldName = (field) => {
    switch (field) {
      case "child_name":
        return "اسم الطفل";
      case "child_id":
        return "هوية الطفل";
      case "date_of_birth":
        return "تاريخ الميلاد";
      case "gender":
        return "الجنس";
      case "blood_type":
        return "زمرة الدم";
      case "birth_weight":
        return "وزن الولادة";
      case "birth_height":
        return "طول الولادة";
      case "birth_type":
        return "نوع الولادة";
      case "birth_place":
        return "مكان الولادة";
      case "birth_hospital":
        return "المستشفى";
      case "pregnancy_weeks":
        return "أسابيع الحمل";
      case "medical_conditions":
        return "الحالة الطبية";
      case "father_name":
        return "اسم الاب";
      case "parent_name":
        return "اسم الام";
      default:
        return field;
    }
  };



  
  const handleDelete = async () => {
    try {
      setError("");
      setChildData(null);
      setSuccessMessage("تم الحذف");
  
      const response = await axios.delete(`http://localhost:8888/APIS/deleteChild/${searchInput}`);
  
      if (response.data.message === "Child deleted successfully") {
        setSuccessMessage("تم الحذف بنجاح");
      }
    } catch (error) {
      setError("حدث خطأ أثناء الحذف");
    }
  };
  




  const handleSearch = async () => {
    try {
      setError("");
      setChildData(null);
      setSuccessMessage("");
  
      if (!isNaN(searchInput)) {
        const response = await axios.get(`http://localhost:8888/APIS/child/${searchInput}`);
        if (response.data && response.data.child) {
          setChildData(Array.isArray(response.data.child) ? response.data.child : [response.data.child]);
        } else {
          setError("الطفل غير موجود");
        }
      } else {
        const [childName, fatherName] = searchInput.split(" ");
        const response = await axios.post("http://localhost:8888/APIS/search-child", {
          child_name: childName,
          father_name: fatherName,
        });
        if (response.data && response.data.child) {
          setChildData(Array.isArray(response.data.child) ? response.data.child : [response.data.child]);
        } else {
          setError("الطفل غير موجود");
        }
      }
    } catch (err) {
      setError("لم يتم العثور على الطفل. تأكد من المعلومات.");
    }
  };
  
  const mapFieldForUpdate = (field) => {
    switch (field) {
      case "child_name":
        return "name";
      default:
        return field;
    }
  };

  const handleSave = async (childId) => {
    try {
      const fieldToUpdate = mapFieldForUpdate(editingField);
      const response = await axios.patch(`http://localhost:8888/APIS/updateChildField/${childId}`, {
        field: fieldToUpdate,
        value: editingValue,
      });
      if (response.data.message) {
        setSuccessMessage("تم تحديث الحقل بنجاح.");
        setChildData((prevData) =>
          prevData.map((child) =>
            child.child_id === childId ? { ...child, [editingField]: editingValue } : child
          )
        );
        setEditingField(null);
        setEditingValue("");
      }
    } catch (err) {
      setError("حدث خطأ أثناء تحديث الحقل. حاول مرة أخرى.");
    }
  };

  const handleEdit = (field, value) => {
    setEditingField(field);
    setEditingValue(value);
  };

  const handleAddChild = async () => {
    console.log("childId1 ",childId1," ||parentId ", parentId,"name  ", name,"dateOfBirth", dateOfBirth, "gender", gender,"medicalConditions", medicalConditions, "bloodType", bloodType,"birthWeight", birthWeight, "currentWeight",currentWeight, "currentHeight",currentHeight, "headCircumference",headCircumference, "birthPlace",birthPlace, "birthHospital",birthHospital,"birthType", birthType, "pregnancyWeeks",pregnancyWeeks,"birthHeight", birthHeight);
    if (!childId1 || !parentId || !name || !dateOfBirth || !gender || !medicalConditions || !bloodType || !birthWeight || !currentWeight || !currentHeight || !headCircumference || !birthPlace || !birthHospital || !birthType || !pregnancyWeeks || !birthHeight) {
      setError("جميع الحقول مطلوبة.");
      return;
    }

    try {
      const response = await axios.post("http://localhost:8888/APIS/addChildren", {
        child_id: childId1,
        mom_id: parentId,
        name: name,
        date_of_birth: dateOfBirth,
        gender: gender,
        medical_conditions: medicalConditions,
        blood_type: bloodType,
        birth_weight: birthWeight,
        current_weight: currentWeight,
        current_height: currentHeight,
        head_circumference: headCircumference,
        birth_place: birthPlace,
        birth_hospital: birthHospital,
        birth_type: birthType,
        pregnancy_weeks: pregnancyWeeks,
        birth_height: birthHeight,
      });

      console.log("response.data.message",response.data.message)
      if (response.data.message) {
        alert(response.data.message)
        setIsAddingChild(false);    }
    } catch (err) {
      setError("حدث خطأ أثناء إضافة الطفل. حاول مرة أخرى.");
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
      </svg>  <h1>صفحة الأطفال </h1>

      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="اسم الطفل واسم الأب أو رقم الهوية"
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
            setIsAddingChild(false);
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
            setIsAddingChild(false);
            handleDelete();
            setChildData(false);

        }}
          style={{
            padding: "10px 15px",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          حذف
        </button>
        <button
onClick={() => {
    setIsAddingChild(true);
    setChildData(false);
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
        إضافة طفل
      </button>
      </div>

      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {successMessage && <p style={{ color: "green" }}>{successMessage}</p>}

      {isAddingChild && (
  <div
    style={{
      marginTop: "20px",
      display: "flex",
      borderRadius:"20px",
      gap: "10px",
      padding: "10px",
      backgroundColor: "#7494ec",

    }}
  >
    <div
      style={{
        flex: 1,
        border: "1px solid #ddd",
        width:"250px",
        borderRadius: "10px",
        padding: "15px",
        backgroundColor: "#fff",
        direction: "rtl",
        textAlign: "right",
      }}
    >
      <div>
        <label>رقم هوية الطفل:</label>
        <input
          type="text"
          value={childId1}
          onChange={(e) => setChildId1(e.target.value)}
          style={{ padding: "5px", width: "90%", marginBottom: "10px" }}
        />
      </div>
      <div>
        <label>رقم هوية الأم:</label>
        <input
          type="text"
          value={parentId}
          onChange={(e) => setParentId(e.target.value)}
          style={{ padding: "5px", width: "90%", marginBottom: "10px" }}
        />
      </div>
      <div>
        <label>اسم الطفل:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: "5px", width: "90%", marginBottom: "10px" }}
        />
      </div>
      <div>
        <label>تاريخ الميلاد:</label>
        <input
          type="date"
          value={dateOfBirth}
          onChange={(e) => setDateOfBirth(e.target.value)}
          style={{ padding: "5px", width: "90%", marginBottom: "10px" }}
        />
      </div>
      <div>
        <label>الجنس:</label>
        <select
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          style={{ padding: "5px", width: "90%", marginBottom: "10px" }}
        >
          <option value="">اختر الجنس</option>
          <option value="ذكر">ذكر</option>
          <option value="أنثى">أنثى</option>
        </select>
      </div>
      <div>
        <label>الحالة الطبية:</label>
        <input
          type="text"
          value={medicalConditions}
          onChange={(e) => setMedicalConditions(e.target.value)}
          style={{ padding: "5px", width: "90%", marginBottom: "10px" }}
        />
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
      <div>
        <label>وزن الولادة:</label>
        <input
          type="text"
          value={birthWeight}
          onChange={(e) => setBirthWeight(e.target.value)}
          style={{ padding: "5px", width: "90%", marginBottom: "10px" }}
        />
      </div>
      <div>
        <label>وزن الطفل الحالي:</label>
        <input
          type="text"
          value={currentWeight}
          onChange={(e) => setCurrentWeight(e.target.value)}
          style={{ padding: "5px", width: "90%", marginBottom: "10px" }}
        />
      </div>
      <div>
        <label>طول الطفل الحالي:</label>
        <input
          type="text"
          value={currentHeight}
          onChange={(e) => setCurrentHeight(e.target.value)}
          style={{ padding: "5px", width: "90%", marginBottom: "10px" }}
        />
      </div>
      <div>
        <label>مدينة الولادة:</label>
        <input
          type="text"
          value={birthPlace}
          onChange={(e) => setBirthPlace(e.target.value)}
          style={{ padding: "5px", width: "90%", marginBottom: "10px" }}
        />
      </div>
      <div>
        <label>نوع الولادة:</label>
        <select
          value={birthType}
          onChange={(e) => setBirthType(e.target.value)}
          style={{ padding: "5px", width: "90%", marginBottom: "10px" }}
        >
          <option value="">اختر نوع الولادة</option>
          <option value="طبيعية">طبيعية</option>
          <option value="قيصرية">قيصرية</option>
        </select>
      </div>
    </div>
  </div>
)}


{childData && (
  <div style={{ 
  
      borderRadius:"20px",
      gap: "10px",
      padding: "10px",
      backgroundColor: "#7494ec",
   }}>
    {childData.map((child, index) => (
      <div key={index} style={{ 
    
        display: "flex",
        gap: "10px",
         }}>
       <div
          style={{
            flex: 1,
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "15px",
            backgroundColor: "#f9f9f9",
          }}
        >

          {Object.entries(child)
  .slice(0, Math.ceil(Object.entries(child).length / 2))
  .map(([field, value]) => (
    <div key={field} style={{ marginBottom: "10px" }}>
      <strong>{translateFieldName(field)}: </strong>
      <span>
        {editingField === field ? (
          <>
            <input
              type="text"
              value={editingValue}
              onChange={(e) => setEditingValue(e.target.value)}
              style={{
                width: "40%",
                padding: "5px",
                borderRadius: "5px",
                border: "1px solid #ddd",
                marginRight: "10px",
              }}
            />
            <button
              onClick={() => handleSave(child.child_id)}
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
            {field.toLowerCase().includes("date") && value
              ? new Date(value).toLocaleDateString("ar-EG", {
                  year: "numeric",
                  month: "2-digit",
                  day: "2-digit",
                })
              : typeof value === "object"
              ? JSON.stringify(value)
              : value}
            <FaPen
              onClick={() => handleEdit(field, value)}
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
          <div
          style={{
            flex: 1,
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "15px",
            backgroundColor: "#f9f9f9",
          }}
        >
          {Object.entries(child)
            .slice(Math.ceil(Object.entries(child).length / 2))
            .map(([field, value]) => (
              <div key={field} style={{ marginBottom: "10px" }}>
                <strong>{translateFieldName(field)}: </strong>
                <span>
                  {editingField === field ? (
                    <>
                      <input
                        type="text"
                        value={editingValue}
                        onChange={(e) => setEditingValue(e.target.value)}
                        style={{
                          padding: "5px",
                          borderRadius: "5px",
                          border: "1px solid #ddd",
                          marginRight: "10px",
                          width:"35%"
                        }}
                      />
                      <button
                        onClick={() => handleSave(child.child_id)}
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
                      {typeof value === "object" ? JSON.stringify(value) : value}
                      <FaPen
                        onClick={() => handleEdit(field, value)}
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
       
     
      </div>
    ))}
  </div>
)}


    </div>
  );
};

export default AdminChildrenPage;
