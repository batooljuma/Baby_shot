import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale } from 'chart.js';

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

const VaccinationStatsScreen = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get('http://localhost:8888/APIS/vaccination-stats');
        setStats(response.data);
      } catch (err) {
        setError('حدث خطأ أثناء تحميل البيانات.');
        console.error(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <div>جاري تحميل البيانات...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  const labels = [
    'حديث الولادة', 'الشهر الأول', 'الشهر الثاني', 'الشهر الرابع',
    'الشهر السادس', 'السنة', 'السنة ونصف', 'الست سنوات', 'الخمسة عشر سنة'
  ];

  const data = [];
  for (const [key, value] of Object.entries(stats.months)) {
    data.push(value); 
  }

  const chartData = {
    labels,
    datasets: [
      {
        label: 'عدد الأطفال',
        data,
        backgroundColor: 'rgba(78, 84, 200, 0.6)',
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'إحصائيات التطعيم في مدينة نابلس',
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'الطعم',
        },
      },
      y: {
        title: {
          display: true,
          text: 'عدد الأطفال',
        },
        beginAtZero: true,
      },
    },
  };

  return (
    <div style={{ padding: '20px', backgroundColor: '#e6f0ff' }}>
      <h1 style={{ textAlign: 'center', color: '#4e54c8' }}>إحصائيات التطعيم في مدينة نابلس</h1>

      {stats && (
        <>
          <div style={{ marginBottom: '20px', padding: '10px', backgroundColor: '#7494ec', borderRadius: '8px' }}>
            <h3 style={{ color: 'white', textAlign: 'center' }}>
              عدد الأطفال الكلي : {stats.totalChildren}
            </h3>
          </div>

          <div style={{
            marginVertical: '20px',
            padding: '10px',
            backgroundColor: '#ffffff',
            borderRadius: '16px',
            boxShadow: '0px 2px 8px rgba(0, 0, 0, 0.1)',
          }}>
            <Bar data={chartData} options={chartOptions} />
          </div>
        </>
      )}
    </div>
  );
};

export default VaccinationStatsScreen;
