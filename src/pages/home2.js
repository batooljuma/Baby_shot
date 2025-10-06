import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const goToSecondPage = () => {
    navigate("/SecondPage");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>أهلاً بك في الصفحة الرئيسية</h1>
      <button onClick={goToSecondPage}>انتقل إلى الصفحة الثانية</button>
    </div>
  );
}

export default Home;
