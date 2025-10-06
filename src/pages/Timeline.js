import React, { useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";
import "./Future_bookings.css";
import photo11 from "../images/9.jpg";
import "./Timeline.css";
import IconsBar from "./Icon1";

const Timeline = () => {
  const [children, setChildren] = useState([]);
  const [selectedChild, setSelectedChild] = useState("");
  const [tests, setTests] = useState([]);
  const [currentPage, setCurrentPage] = useState(0); 
  const cardsPerPage = 3; 

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const decodedToken = jwtDecode(token);
    const parentId = decodedToken.id;

    const fetchChildren = async () => {
      try {
        const res = await fetch(`http://localhost:8888/APIS/getChildrenByParentId/${parentId}`);
        const data = await res.json();
        setChildren(data.users || []);
      } catch {
        console.error("Error fetching children");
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
        console.error("Error fetching tests with details");
      }
    };

    fetchTestsWithDetails(selectedChild);
  }, [selectedChild]);

  const handleChildChange = (e) => {
    setSelectedChild(e.target.value);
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
            <IconsBar />
            <img src={photo11} alt="photo1" className="photo12" />

      <h1>اختيار الطفل الذي تريد عرض فحوصاته</h1>

      <div style={{ marginBottom: "20px" }}>
        <label htmlFor="childSelect" style={{ display: "block", fontSize: "16px", color: "gray" }}>
          اختر الطفل
        </label>
        <select
          id="childSelect"
          value={selectedChild}
          onChange={handleChildChange}
          style={{
            width: "25%",
            padding: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc",
            fontSize: "16px",
            color: "#34495e",
            backgroundColor: "#ecf0f1",
          }}
        >
          <option value="">-- اختر طفل --</option>
          {children.map((child) => (
            <option key={child.child_id} value={child.child_id}>
              {child.name}
            </option>
          ))}
        </select>
      </div>

      <div style={{ marginTop: "20px",direction:'rtl' }}>
        {currentTests.length > 0 ? (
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
        ) : (
          <p style={{ color: "gray", fontSize: "16px" }}>لا توجد بيانات لعرضها</p>
        )}

     
      </div>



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
  );
};

export default Timeline;
