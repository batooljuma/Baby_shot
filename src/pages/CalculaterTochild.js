import React, { useState, useCallback } from "react";
import "./CalculaterTochild.css";
import 'font-awesome/css/font-awesome.min.css';
import IconsBar from "./Icon1";

function CalculaterTochild() {
  const [birthDate, setBirthDate] = useState("");
  const [gender, setGender] = useState("أنثى");
  const [height, setHeight] = useState(70);
  const [weight, setWeight] = useState(12);
  const [headCircumference, setHeadCircumference] = useState(40);
  const [result, setResult] = useState("");
  const [showWarning, setShowWarning] = useState(false); 

  const calculateAge = useCallback((birthDate) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const month = today.getMonth() - birth.getMonth();
    if (month < 0 || (month === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  }, []);


  const getGrowthRanges = useCallback((age) => {
    let heightRange, weightRange, headCircumferenceRange;

    if (age >= 0 && age < 1) {
      heightRange = [45, 60];
      weightRange = [2.5, 4];
      headCircumferenceRange = [33, 37];
    } else if (age >= 1 && age < 3) {
      heightRange = [55, 65];
      weightRange = [4, 6];
      headCircumferenceRange = [37, 41];
    } else if (age >= 3 && age < 6) {
      heightRange = [60, 75];
      weightRange = [6, 11];
      headCircumferenceRange = [41, 46];
    } else if (age >= 6 && age < 10) {
      heightRange = [75, 85];
      weightRange = [10, 12];
      headCircumferenceRange = [46, 48];
    } else if (age >= 10 && age < 12) {
      heightRange = [80, 95];
      weightRange = [12, 15];
      headCircumferenceRange = [48, 50];
    } else if (age >= 12 && age < 18) {
      heightRange = [90, 100];
      weightRange = [14, 16];
      headCircumferenceRange = [50, 52];
    } else if (age >= 18 && age < 24) {
      heightRange = [95, 105];
      weightRange = [16, 18];
      headCircumferenceRange = [52, 54];
    } else if (age >= 24 && age < 36) {
      heightRange = [100, 110];
      weightRange = [18, 20];
      headCircumferenceRange = [54, 55];
    } else if (age >= 36 && age < 48) {
      heightRange = [105, 115];
      weightRange = [20, 22];
      headCircumferenceRange = [55, 56];
    } else if (age >= 48 && age < 60) {
      heightRange = [110, 120];
      weightRange = [22, 24];
      headCircumferenceRange = [55, 56];
    } else if (age >= 60 && age < 72) {
      heightRange = [115, 125];
      weightRange = [24, 26];
      headCircumferenceRange = [55, 57];
    } else if (age >= 72 && age < 84) {
      heightRange = [120, 130];
      weightRange = [26, 28];
      headCircumferenceRange = [56, 57];
    } else if (age >= 84 && age < 96) {
      heightRange = [125, 135];
      weightRange = [28, 30];
      headCircumferenceRange = [57, 58];
    } else if (age >= 96 && age < 108) {
      heightRange = [130, 140];
      weightRange = [30, 32];
      headCircumferenceRange = [58, 59];
    } else if (age >= 108 && age < 120) {
      heightRange = [135, 145];
      weightRange = [32, 35];
      headCircumferenceRange = [58, 59];
    } else if (age >= 120 && age < 132) {
      heightRange = [140, 150];
      weightRange = [35, 40];
      headCircumferenceRange = [59, 60];
    } else if (age >= 132 && age < 144) {
      heightRange = [145, 155];
      weightRange = [40, 45];
      headCircumferenceRange = [59, 60];
    } else if (age >= 144 && age < 156) {
      heightRange = [150, 160];
      weightRange = [45, 50];
      headCircumferenceRange = [60, 61];
    } else if (age >= 156 && age < 168) {
      heightRange = [155, 165];
      weightRange = [50, 55];
      headCircumferenceRange = [61, 62];
    } else {
      heightRange = [0, 0];
      weightRange = [0, 0];
      headCircumferenceRange = [0, 0];
    }

    return { heightRange, weightRange, headCircumferenceRange };
  }, []);

  const checkGrowth = () => {
    if (!birthDate) {
      setResult("يرجى إدخال تاريخ الولادة.");
      return;
    }

    const age = calculateAge(birthDate);
    const { heightRange, weightRange, headCircumferenceRange } = getGrowthRanges(age);

    let errorMessages = [];

    if (height < heightRange[0] || height > heightRange[1]) {
      errorMessages.push(`الطول غير مناسب. يجب أن يكون بين ${heightRange[0]} و ${heightRange[1]} سم.`);
    }
    if (weight < weightRange[0] || weight > weightRange[1]) {
      errorMessages.push(`الوزن غير مناسب. يجب أن يكون بين ${weightRange[0]} و ${weightRange[1]} كغ.`);
    }
    if (headCircumference < headCircumferenceRange[0] || headCircumference > headCircumferenceRange[1]) {
      errorMessages.push(`محيط الرأس غير مناسب. يجب أن يكون بين ${headCircumferenceRange[0]} و ${headCircumferenceRange[1]} سم.`);
    }

    if (errorMessages.length === 0) {
      setResult("تهانينا! القيم ضمن النطاق الطبيعي للنمو.");
    } else {
      setResult(errorMessages.join(" "));
      setShowWarning(true); 
    }
  };

  return (
    <div className="container12">
            <IconsBar />

      <h1>حاسبة نمو الطفل</h1>
      <div className="form-group">
        <label htmlFor="birth-date">تاريخ الولادة</label>
        <input
          type="date"
          id="birth-date"
          value={birthDate}
          onChange={(e) => setBirthDate(e.target.value)}
          max={new Date().toISOString().split("T")[0]}
        />
      </div>
      <div className="form-group gender-group">
        <label>الجنس</label>
        <button className={gender === "أنثى" ? "active" : ""} onClick={() => setGender("أنثى")}>
          أنثى
        </button>
        <button className={gender === "ذكر" ? "active" : ""} onClick={() => setGender("ذكر")}>
          ذكر
        </button>
      </div>
      <div className="form-group">
        <label htmlFor="child-height"        >
        <i className="fa fa-ruler-combined"></i> 
          طول الطفل (بالسنتيمترات)</label>
        <input
          type="range"
          id="child-height"
          min="43"
          max="170"
          value={height}
          onChange={(e) => setHeight(Number(e.target.value))}
        />
        <span>{height} سم</span>
      </div>
      <div className="form-group">
        <label htmlFor="child-weight">
        <i className="fa fa-weight"></i>
          وزن الطفل (بالكيلوغرامات)</label>
        <input
          type="range"
          id="child-weight"
          min="2"
          max="60"
          value={weight}
          onChange={(e) => setWeight(Number(e.target.value))}
        />
        <span>{weight} كغ</span>
      </div>
      <div className="form-group">
        <label htmlFor="child-head-circumference"
        >
 <i className="fa fa-user"></i> 
           محيط رأس الطفل (بالسنتيمترات)</label>
        <input
          type="range"
          id="child-head-circumference"
          min="32"
          max="62"
          value={headCircumference}
          onChange={(e) => setHeadCircumference(Number(e.target.value))}
        />
        <span>{headCircumference} سم</span>
      </div>
      <button onClick={checkGrowth}>تحقق من النمو</button>
      <div className="result">{result && <p>{result}</p>}</div>
      {showWarning && (
        <div className="modal">
          <div className="modal-content">
            <div className="warning-icon">⚠️</div>
            <p>النتائج ليست طبيعية 
            من الأفضل مراجعة الطبيب لأخذ تفاصيل دقيقة أكثر</p>
            <button className="close-btn" onClick={() => setShowWarning(false)}>
              X
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CalculaterTochild;