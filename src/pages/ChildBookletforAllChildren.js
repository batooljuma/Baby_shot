import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './ChildBookletforAllChildren.css';
import { FaChild, FaGenderless, FaCity, FaMedkit, FaSearch } from 'react-icons/fa'; 
import { FaBirthdayCake } from 'react-icons/fa'; 

function App() {
    const [filters, setFilters] = useState({
        gender: '',
        age: '',
        city: '',
        birth_type: '',
        child_id: ''
    });
    const [children, setChildren] = useState([]);
    const [loading, setLoading] = useState(true); 

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        return `${day}-${month}-${year}`;
    };

    const fetchChildAge = async (childId) => {
        try {
            const response = await axios.get(`http://localhost:8888/APIS/getChildAgeAndVaccine/${childId}`);
            const { years, months, days } = response.data.age;
            return `${years} سنة، ${months} شهر، ${days} يوم`;
        } catch (error) {
            console.error('Error fetching age:', error);
            return 'غير متوفر';
        }
    };

    const fetchChildren = async (filters = {}) => {
        setLoading(true); 
        try {
            const response = await axios.get('http://localhost:8888/APIS/childrenfordoctor', { params: filters });
            const enrichedData = await Promise.all(
                response.data.map(async (child) => {
                    const regResponse = await axios.get(`http://localhost:8888/APIS/registrations/${child.parent_id}`);
                    const childAge = await fetchChildAge(child.child_id);
                    return {
                        ...child,
                        father_name: regResponse.data.husbandName,
                        mother_name: regResponse.data.name,
                        contact_number: regResponse.data.contactNumber,
                        age: childAge,
                    };
                })
            );
            setChildren(enrichedData);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false); 
        }
    };

    useEffect(() => {
        fetchChildren();
    }, []);

    const handleFilterChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    const applyFilters = () => {
        fetchChildren(filters); 
    };

    return (
        <div className="app-container">
            <h1 className="header">معلومات الأطفال</h1>
            <div className="filters-container">
                <div className="filter-item">
                    <label
                   
                    ><FaChild /> رقم الطفل:</label>
                    <input
                        type="text"
                        name="child_id"
                        style={{
                          
                          marginBottom:"20px"
                          ,borderRadius:"5px"}}
                        value={filters.child_id}
                        onChange={handleFilterChange}
                    />
                </div>
                <div className="filter-item">
                    <label><FaGenderless /> الجنس:</label>
                    <select name="gender" onChange={handleFilterChange}>
                        <option value="">الكل</option>
                        <option value="ذكر">ذكر</option>
                        <option value="انثى">انثى</option>
                    </select>
                </div>
                <div className="filter-item">
                    <label><FaBirthdayCake />العمر:</label>
                    <select name="age" onChange={handleFilterChange}>
                        <option value="">الكل</option>
                        <option value="حديث الولادة">حديث الولادة</option>
                        <option value="شهر">شهر</option>
                        <option value="شهر-شهرين">شهر - شهرين</option>
                        <option value="شهرين-شهور">شهرين - 4 شهور</option>
                        <option value="4شهور-6شهور">4 شهور - 6 شهور</option>
                        <option value="6شهور-سنه">6 شهور - سنة</option>
                        <option value="سنه-سنة ونصف">سنة - سنة ونصف</option>
                        <option value="سنة ونصف-3سنوات">سنة ونصف - 3 سنوات</option>
                        <option value="3سنوات-6سنوات">3 سنوات - 6 سنوات</option>
                        <option value="6سنوات-خمسة عشر سنة">6 سنوات - 15 سنة</option>
                        <option value="15سنه واكثر">15 سنة وأكثر</option>
                    </select>
                </div>
                <div className="filter-item">
                    <label><FaCity /> المدينة:</label>
                    <select name="city" onChange={handleFilterChange}>
                        <option value="">الكل</option>
                        <option value="رام الله">رام الله</option>
                        <option value="نابلس">نابلس</option>
                        <option value="الخليل">الخليل</option>
                        <option value="بيت لحم">بيت لحم</option>
                        <option value="جنين">جنين</option>
                    </select>
                </div>
                <div className="filter-item">
                    <label><FaMedkit /> نوع الولادة:</label>
                    <select name="birth_type" onChange={handleFilterChange}>
                        <option value="">الكل</option>
                        <option value="طبيعية">طبيعية</option>
                        <option value="عملية">عملية</option>
                    </select>
                </div>
                <button className="filter-button" onClick={applyFilters}>
                    <FaSearch
                    
                    style={{marginLeft:"20px"}}
                    /> تطبيق الفلترة
                </button>
            </div>

            {loading ? (
                <div className="loading">جاري تحميل البيانات...</div> 
            ) : (
                <>
                    <h2 className="results-header">نتائج الفلترة:</h2>
                    <div className="table-container">
                        <table className="results-table">
                            <thead>
                                <tr>
                                    <th>الاسم</th>
                                    <th>العمر</th>
                                    <th>الجنس</th>
                                    <th>المدينة</th>
                                    <th>نوع الولادة</th>
                                    <th>اسم الأب</th>
                                    <th>اسم الأم</th>
                                    <th>رقم الاتصال</th>
                                    <th>رقم الطفل</th>
                                    <th>تاريخ الولادة</th>
                                    <th>حالة طبية</th>
                                    <th>نوع الدم</th>
                                    <th>وزن الولادة</th>
                                    <th>مكان الولادة</th>
                                    <th>مستشفى الولادة</th>
                                    <th>أسابيع الحمل</th>
                                    <th>طول الولادة</th>
                                </tr>
                            </thead>
                            <tbody>
                                {children.length > 0 ? (
                                    children.map((child) => (
                                        <tr key={child.child_id}>
                                            <td>{child.name}</td>
                                            <td>{child.age}</td>
                                            <td>{child.gender}</td>
                                            <td>{child.birth_place}</td>
                                            <td>{child.birth_type}</td>
                                            <td>{child.father_name}</td>
                                            <td>{child.mother_name}</td>
                                            <td>{child.contact_number}</td>
                                            <td>{child.child_id}</td>
                                            <td>{formatDate(child.date_of_birth)}</td>
                                            <td>{child.medical_conditions}</td>
                                            <td>{child.blood_type}</td>
                                            <td>{child.birth_weight}</td>
                                            <td>{child.birth_place}</td>
                                            <td>{child.birth_hospital}</td>
                                            <td>{child.pregnancy_weeks}</td>
                                            <td>{child.birth_height}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="19" className="no-data">
                                            لا توجد بيانات مطابقة
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </>
            )}
        </div>
    );
}

export default App;
   