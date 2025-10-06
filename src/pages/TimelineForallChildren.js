import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Future_bookings.css";
import photo11 from "../images/9.jpg";
import "./Timeline.css";
import { jwtDecode } from "jwt-decode";

const Timeline = () => {
  const [children, setChildren] = useState([]);
  const [parentNames, setParentNames] = useState({});
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredChildren, setFilteredChildren] = useState([]);
  const [tests, setTests] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [showAddTestModal, setShowAddTestModal] = useState(false);
  const token = localStorage.getItem("token");
  let decodedToken = {};
  if (token) {
    try {
      decodedToken = jwtDecode(token);
    } catch (err) {
      console.error("فشل فك التوكن:", err);
    }
  }

  const [formData1, setFormData1] = useState({
    child_id: "",
    Birth_month: "",
    Birth_Year: "",
    head_circumference: "",
    height: "",
    weight: "",
    Childs_age_in_months_at_the_time_of_measurement: ""
    });
  const getTodayDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };
  const [testDate, setTestDate] = useState(getTodayDate());


  const fetchChildInfo = async (childId) => {
    try {
      const res = await axios.get(`http://localhost:8888/APIS/childinfo/${childId}`);
      const childData = res.data.child_info;
  
      setFormData1({
       
        child_id: childData.child_id,
        Birth_month: childData.Birth_month,
        Birth_Year: childData.Birth_Year,
        Childs_age_in_months_at_the_time_of_measurement: childData.Childs_age_in_months,
      });
    } catch (error) {
      console.error("خطأ في جلب بيانات الطفل:", error);
    }
  };




  const [formData, setFormData] = useState({
    name: "",
    description: "",
    test_date:testDate,
    test_result: "",
    child_id: "",
    clinic_id: decodedToken.clinic_id,
    doctor_id: decodedToken.id,
  });
  const cardsPerPage = 3;
  const handleOpenModal = () => setShowAddTestModal(true);
  const handleCloseModal = () => setShowAddTestModal(false);
  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleInputChange1 = (e) => {
    const { name, value } = e.target;
    setFormData1({
      ...formData1,
      [name]: value
    });
  };
  
 
  
  useEffect(() => {
    const fetchChildren = async () => {
      try {
        const res = await fetch(`http://localhost:8888/APIS/showallchildren`);
        const data = await res.json();
        setChildren(data.children || []);
        
        // جلب أسماء الآباء
        const parentPromises = data.children.map((child) =>
          axios
            .get(`http://localhost:8888/APIS/getPerent/${child.parent_id}`)
            .then((response) => ({
              childId: child.child_id,
              parentName: response.data.users[0]?.husbandName || "غير محدد",
            }))
        );

        const parentResults = await Promise.all(parentPromises);
        const parentNameMap = parentResults.reduce((acc, { childId, parentName }) => {
          acc[childId] = parentName;
          return acc;
        }, {});
        
        setParentNames(parentNameMap);
      } catch {
        console.error("حدث خطأ أثناء جلب بيانات الأطفال");
      }
    };

    fetchChildren();
  }, []);

  useEffect(() => {
    const fetchTestsWithDetails = async (childId) => {
      if (!childId) {
        setTests([]);
        return;
      }

      try {
        const res = await fetch(`http://localhost:8888/APIS/showAlltestToChildrenById/${childId}`);
        const testsData = await res.json();
        const tests = testsData.users || [];

        const updatedTests = await Promise.all(
          tests.map(async (test) => {
            const [doctorRes, clinicRes] = await Promise.all([
              fetch(`http://localhost:8888/APIS/showdoctornameByid/${test.doctor_id}`).then((res) => res.json()),
              fetch(`http://localhost:8888/APIS/showclinicnameByid/${test.clinic_id}`).then((res) => res.json()),
            ]);

            const doctorName = doctorRes.users?.[0]?.name || "غير متوفر";
            const clinicName = clinicRes.users?.[0]?.name || "غير متوفر";

            return { ...test, doctorName, clinicName };
          })
        );

        setTests(updatedTests);
      } catch {
        console.error("حدث خطأ أثناء جلب بيانات الفحوصات");
      }
    };

    if (filteredChildren.length > 0) {
      fetchTestsWithDetails(filteredChildren[0].child_id); 
    }
  }, [filteredChildren]);

  const handleSearch = () => {
    const queryLower = searchQuery.toLowerCase();
    const filtered = children.filter((child) => {
      const childFullName = `${child.name} ${parentNames[child.child_id]}`.toLowerCase();
      const childId = child.child_id.toString();
      return (
        childFullName === queryLower || childId === queryLower
      );
    });
    setFilteredChildren(filtered);
    setCurrentPage(0); 
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => prev + 1);
  };

  const handlePrevPage = () => {
    setCurrentPage((prev) => prev - 1);
  };

  const startIndex = currentPage * cardsPerPage;
  const currentTests = tests.slice(startIndex, startIndex + cardsPerPage);

  return (
    <div className="div12">
      <img src={photo11} alt="photo1" className="photo12" />

      <h1 style={{color:"#7494ec"}}>فحوصات الاطفال</h1>

      <div style={{ marginBottom: "20px" }}>
        <label htmlFor="searchInput" style={{ display: "block", fontSize: "16px", color: "gray" }}>
          ابحث عن الطفل (اسم الطفل واسم الأب أو رقم الطفل)
        </label>
        <button
        onClick={handleOpenModal}
        style={{
          padding: "10px 20px",
          marginLeft: "10px",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        إضافة فحص
      </button>




      {showAddTestModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0, 0, 0, 0.7)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: "linear-gradient(90deg, #e2e2e2, #c9d6ff)",
              padding: "20px",
              borderRadius: "10px",
              width: "400px",
              color: "white",
              position: "relative",
            }}
          >
            <button
              onClick={handleCloseModal}
              style={{
                position: "absolute",
                top: "10px",
                right: "10px",
                backgroundColor: "transparent",
                color: "red",
                border: "none",
                fontSize: "20px",
              }}
            >
              X
            </button>

           
            <h2>إضافة فحص جديد</h2>
      
            <select
  name="child_id"
  value={formData.child_id}
  onChange={async (e) => {
    const selectedChildId = e.target.value; 
    handleInputChange(e); 
    handleInputChange1(e); 
    if (selectedChildId) {
      await fetchChildInfo(selectedChildId);
    }
  }}
  style={{ width: "96%", textAlign: "right", marginBottom: "10px", padding: "10px" }}
>
  <option value="">اختر رقم الطفل</option>
  {children.map((child) => {
    const parentName = parentNames[child.child_id] || "غير محدد";
    return (
      <option key={child.child_id} value={child.child_id}>
        {child.child_id} - {child.name} {parentName}
      </option>
    );
  })}
</select>

      
      
       <input
              type="text"
              name="name"
              placeholder="اسم الفحص"
              value={formData.name}
              onChange={handleInputChange}
              style={{ width: "90%", textAlign: "right" , marginBottom: "10px", padding: "10px" }}
            />
            <textarea
              name="description"
              placeholder="الوصف"
              value={formData.description}
              onChange={handleInputChange}
              style={{ width: "90%", textAlign: "right" , marginBottom: "10px", padding: "10px" }}
            />
           











            <input
              type="text"
              name="test_result"
              placeholder="نتيجة الفحص"
              value={formData.test_result}
              onChange={handleInputChange}
              style={{ width: "90%", textAlign: "right" , marginBottom: "10px", padding: "10px" }}
            />
           





           <input
  type="text"
  name="weight"
  placeholder="الوزن"
  value={formData1.weight}
  onChange={handleInputChange1}
  style={{ width: "25%", textAlign: "right", marginBottom: "10px", padding: "10px" }}
/>
<input
  type="text"
  name="height"
  placeholder="الطول"
  value={formData1.height}
  onChange={handleInputChange1}
  style={{ width: "25%", textAlign: "right", marginBottom: "10px", padding: "10px" }}
/>
<input
  type="text"
  name="head_circumference"
  placeholder="محيط الرأس"
  value={formData1.head_circumference}
  onChange={handleInputChange1}
  style={{ width: "25%", textAlign: "right", marginBottom: "10px", padding: "10px" }}
/>





<button
  style={{ width: "90%" }}
  onClick={async () => {
    try {
      const childMeasurementsData = {
        child_id: formData1.child_id,
        Birth_month: formData1.Birth_month,
        Birth_Year: formData1.Birth_Year,
        head_circumference: formData1.head_circumference,
        height: formData1.height,
        weight: formData1.weight,
        Childs_age_in_months_at_the_time_of_measurement: formData1.Childs_age_in_months_at_the_time_of_measurement,
      };

      const testData = {
        name: formData.name,
        description: formData.description,
        test_date: formData.test_date,
        test_result: formData.test_result,
        child_id: formData.child_id,
        clinic_id: formData.clinic_id,
        doctor_id: formData.doctor_id,
      };

      console.log("تم إرسال بيانات القياسات:", childMeasurementsData);
      console.log("تم إرسال بيانات الفحص:", testData);

      const response1 = await axios.post("http://localhost:8888/APIS/addchildmeasurements", childMeasurementsData);
      console.log("تم إرسال بيانات القياسات بنجاح:", response1.data);

      const response2 = await axios.post("http://localhost:8888/APIS/addTest", testData);
      console.log("تم إرسال بيانات الفحص بنجاح:", response2.data);

      alert("تم إضافة القياسات والفحص بنجاح!");

      setFormData({
        name: "",
        description: "",
        test_date: getTodayDate(),
        test_result: "",
        child_id: "",
        clinic_id: decodedToken.clinic_id,
        doctor_id: decodedToken.id,
      });

      setFormData1({
        child_id: "",
        Birth_month: "",
        Birth_Year: "",
        head_circumference: "",
        height: "",
        weight: "",
        Childs_age_in_months_at_the_time_of_measurement: "",
      });

      handleCloseModal();
    } catch (error) {
      console.error("حدث خطأ أثناء إرسال البيانات:", error);
      alert("فشل في إضافة القياسات والفحص. يرجى المحاولة مرة أخرى.");
    }
  }}
>
  إرسال
</button>



          </div>
        </div>
      )}










        <input
          type="text"
          id="searchInput"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="أدخل اسم الطفل أو رقم الطفل"
          style={{
            width: "25%", textAlign: "right" ,
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc",
            fontSize: "16px",
            color: "#34495e",
            backgroundColor: "#ecf0f1",
          }}
        />
        <button
          onClick={handleSearch}
          style={{
            padding: "10px 20px",
            marginLeft: "10px",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          بحث
        </button>
      </div>

      <div style={{ marginTop: "20px" }}>
        {filteredChildren.length > 0 ? (
          <div className="card-container">
            {filteredChildren.map((child) => (
          <div style={{ display: 'flex',width:"400px"}}>
          <div style={{ flex: 1 }}>
            <p><strong>رقم الطفل:</strong> {child.child_id}</p>

          </div>
          <div style={{ flex: 1 }}>
          <p><strong>اسم الأب:</strong> {parentNames[child.child_id]}</p>
          </div>
          <div style={{ flex: 1}}>    
          <p><strong>اسم الطفل:</strong> {child.name}</p>

          </div>
        </div>
            ))}
          </div>
        ) : (
          <p style={{ color: "gray", fontSize: "16px" }}>لا توجد بيانات لعرضها</p>
        )}

        {filteredChildren.length > 0 && currentTests.length > 0 && (
          <div className="card-container">
            {currentTests.map((test) => (
              <div className="card1" key={test.id}>
                <h3>{test.clinicName}</h3>
                <p>
                  <strong>الطبيب:</strong> {test.doctorName}
                </p>
                <p>
                  <strong>تاريخ الفحص:</strong> {new Date(test.test_date).toLocaleDateString()}
                </p>
                <p>
                  <strong>النتيجة:</strong> {test.test_result}
                </p>
                <p>
                  <strong>اسم الفحص:</strong> {test.name}
                </p>
                <p>
                  <strong>الوصف:</strong> {test.description}
                </p>
              </div>
            ))}
          </div>
        )}

        <div className="pagination-buttons">
          {currentPage > 0 && (
            <button className="prev-button" onClick={handlePrevPage}>
              عرض السابق ↑
            </button>
          )}
          {startIndex + cardsPerPage < tests.length && (
            <button className="next-button" onClick={handleNextPage}>
              عرض التالي ↓
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Timeline;
