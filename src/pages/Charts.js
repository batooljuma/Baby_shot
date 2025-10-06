import React, { useState, useEffect } from 'react';
import { Chart } from 'react-google-charts';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';  
import './Charts.css'; 
import IconsBar from "./Icon1";

const Charts = () => {
  const [data, setData] = useState([]);
  const [children, setChildren] = useState([]);
  const [selectedChildId, setSelectedChildId] = useState('');
  const [chartType1, setChartType1] = useState('LineChart');
  const [chartType2, setChartType2] = useState('LineChart');
  const [chartType3, setChartType3] = useState('LineChart');
  const [idealChildData, setIdealChildData] = useState([]);
  const navigate = useNavigate(); 
  const getTokenData = () => {
    const token = localStorage.getItem("token");  
    if (token) {
      const decodedToken = jwtDecode(token); 
      return decodedToken; 
    }
    return null;
  };

  const fetchChildrenData = async (parentId) => {
    try {
      const response = await axios.get(`http://localhost:8888/APIS/getChildrenByParentId/${parentId}`);
      if (response.data && response.data.users) {
        setChildren(response.data.users); 
      }
    } catch (error) {
      console.error("Error fetching children data:", error);
    }
  };

  const fetchChildData = async (childId) => {
    try {
      const response = await axios.get(`http://localhost:8888/APIS/weightHight/${childId}`);
      setData(response.data.child);
    } catch (error) {
      console.error("Error fetching child data:", error);
    }
  };

  const fetchIdealChildData = async () => {
    try {
      const response = await axios.get("http://localhost:8888/APIS/ideal_child_data");
      setIdealChildData(response.data.ideal_child_data); 
    } catch (error) {
      console.error("Error fetching ideal child data:", error);
    }
  };

  useEffect(() => {
    const tokenData = getTokenData(); 
    if (tokenData && tokenData.id) {
      fetchChildrenData(tokenData.id); 
    }
    fetchIdealChildData(); 
  }, []);

  const heightWeightData = data.length === 0 ? [['Height', 'Weight'], [0, 0]] : [
    ['Height', 'Weight'],
    ...data.map(item => [item.height, item.weight]),
  ];

  const weightAgeData = data.length === 0 ? [['Age (Months)', 'Weight'], [0, 0]] : [
    ['Age (Months)', 'Weight'],
    ...data.map(item => [item.Childs_age_in_months_at_the_time_of_measurement, item.weight]),
  ];

  const headCircumferenceAgeData = data.length === 0 ? [['Age (Months)', 'Head Circumference'], [0, 0]] : [
    ['Age (Months)', 'Head Circumference'],
    ...data.map(item => [item.Childs_age_in_months_at_the_time_of_measurement, item.head_circumference]),
  ];

  const idealHeightWeightData = idealChildData.length === 0 ? [['Height', 'Weight'], [0, 0]] : [
    ['Height', 'Weight'],
    ...idealChildData.map(item => [item.height_cm, item.weight_kg]),
  ];

  const idealWeightAgeData = idealChildData.length === 0 ? [['Age (Months)', 'Weight'], [0, 0]] : [
    ['Age (Months)', 'Weight'],
    ...idealChildData.map(item => [item.age_months, item.weight_kg]),
  ];

  const idealHeadCircumferenceAgeData = idealChildData.length === 0 ? [['Age (Months)', 'Head Circumference'], [0, 0]] : [
    ['Age (Months)', 'Head Circumference'],
    ...idealChildData.map(item => [item.age_months, item.head_circumference_cm]),
  ];

  const handleChartChange = (chartIndex, type) => {
    if (chartIndex === 1) setChartType1(type);
    if (chartIndex === 2) setChartType2(type);
    if (chartIndex === 3) setChartType3(type);
  };

  const handleChildChange = (event) => {
    setSelectedChildId(event.target.value);
    fetchChildData(event.target.value);   };
  return (
    <div className="a123" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center',zIndex: 1 }}>
          <IconsBar />
          <h1  style={{ position: 'relative', zIndex: 1 ,color:"white"}}>اختر الطفل الذي تريد عرض احصائياته </h1>
      
      <div>
        <select  style={{ position: 'relative', zIndex: 1 }}id="childSelect" onChange={handleChildChange} value={selectedChildId}>
          <option value="">اختر طفل</option>
          {children.map(child => (
            <option key={child.child_id} value={child.child_id}>
              {child.name} 
            </option>
          ))}
        </select>
      </div>
      
      <svg
       style={{ position: 'absolute', top: 0, zIndex: 0 }}
        width="100%"
        height="260"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="curvee"
      >
        <path
          d="M0,50 C25,0 75,100 100,50 L100,0 L0,0 Z"
          fill="#7494ec"
        />
      </svg>
  

  <div className="chart-container">
    <div className='mm' >

      
      <Chart
       className='mmm chart'
        chartType={chartType1}
        data={heightWeightData}
      width="80%"
        height="300px"
        options={{
          title: 'وزن طفلك بالنسبة لطوله',
          hAxis: { title: 'الطول (سم)', minValue: 30, maxValue: 120 },
          vAxis: { title: 'الوزن (كغ)', minValue: 3, maxValue: 25 },
          colors: ['#FF5733'],
          legend: 'none',
        }}
      />
     
    </div>

    <div className='m'>
      <Chart
       className="chart"
        chartType={chartType1}
        data={idealHeightWeightData}
        width="80%"
        height="300px"
        options={{
          title: 'الوزن بالنسبة للطول المثالي للأطفال ',
          hAxis: { title: 'الطول (سم)', minValue: 30, maxValue: 120 },
          vAxis: { title: 'الوزن (كغ)', minValue: 3, maxValue: 25 },
          legend: 'none',
        }}
      />
       <div className="button-container">
        <button onClick={() => handleChartChange(1, 'LineChart')}>خط</button>
        <button onClick={() => handleChartChange(1, 'BarChart')}>شريطي</button>
      </div>
    </div>

    <div  className='mm'>
      <Chart
      
       className='mmm chart'
        chartType={chartType2}
        data={weightAgeData}
      width="80%"
        height="300px"
        options={{
          title: 'وزن طفلك بالنسبة لعمره  ',
          hAxis: { title: 'العمر (بالشهور)', minValue: 0, maxValue: 60 },
          vAxis: { title: 'الوزن (كغ)', minValue: 3, maxValue: 25 },
          colors: ['#FF5733'],
          legend: 'none',
        }}
      />
     
    </div>

    <div className='m'>
      <Chart
       className="chart"
        chartType={chartType2}
        data={idealWeightAgeData}
        width="80%"
        height="300px"
        options={{
          title: 'الوزن بالنسبة للعمر المثالي للأطفال ',
          hAxis: { title: 'العمر (بالشهور)', minValue: 0, maxValue: 60 },
          vAxis: { title: 'الوزن (كغ)', minValue: 2, maxValue: 25 },
          legend: 'none',
        }}
      />
       <div className="button-container">
        <button onClick={() => handleChartChange(2, 'LineChart')}>خط</button>
        <button onClick={() => handleChartChange(2, 'BarChart')}>شريطي</button>
      </div>
    </div>

    <div  className='mm'>
      <Chart
       className='mmm chart'
        chartType={chartType3}
        data={headCircumferenceAgeData}
       width="80%"
        height="300px"
        options={{
          title: ' محيط الرأس بالنسبة لعمر طفلك ',
          hAxis: { title: 'العمر (بالشهور)', minValue: 0, maxValue: 60 },
          vAxis: { title: 'محيط الرأس (سم)', minValue: 30, maxValue: 55 },
          colors: ['#FF5733'],
          legend: 'none',
        }}
      />
      
    </div>

    <div className='m'>
      <Chart
      className="chart"
        chartType={chartType3}
        data={idealHeadCircumferenceAgeData}
       width="80%"
        height="300px"
        options={{
          title: 'محيط الرأس بالنسبة للعمر بشكل مثالي للأطفال ',
          hAxis: { title: 'العمر (بالشهور)', minValue: 0, maxValue: 60 },
          vAxis: { title: 'محيط الرأس (سم)', minValue: 30, maxValue: 55 },
          legend: 'none',
        }}
      />
      <div className="button-container">
        <button onClick={() => handleChartChange(3, 'LineChart')}>خط</button>
        <button onClick={() => handleChartChange(3, 'BarChart')}>شريطي</button>
      </div>
    </div>
  </div>
</div>


      
        );
};

export default Charts;
