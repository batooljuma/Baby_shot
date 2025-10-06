import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaCheckCircle, FaTimesCircle, FaChild, FaSearch } from "react-icons/fa";
import "./VaccineDoctor.css";

const VaccineDoctor = () => {
  const [children, setChildren] = useState([]);
  const [filteredChildren, setFilteredChildren] = useState([]);
  const [vaccineDetails, setVaccineDetails] = useState({});
  const [nextVaccine, setNextVaccine] = useState({});
  const [nextVaccineDate, setNextVaccineDate] = useState({});
  const [parents, setParents] = useState({});
  const [filters, setFilters] = useState({ name: "" });
  const [loading, setLoading] = useState(true);
  const [futureAppointments, setFutureAppointments] = useState({});

  const formatVaccineText = (text) => {
    const vaccineMap = {
      month0: "حديث الولادة",
      month1: "الشهر الأول",
      month2: "الشهر الثاني",
      month4: "الشهر الرابع",
      month6: "الشهر السادس",
      month12: "السنة الأولى",
      month18: "السنة والنصف",
      year6: "السنة السادسة",
      year15: "السنة الخامسة عشرة",
    };
    return vaccineMap[text] ? `طعم ${vaccineMap[text]}` : "لا يوجد";
  };

  const formatDate = (date) =>
    date
      ? new Date(date).toLocaleDateString("ar-EG", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      : "غير محدد";

  const fetchData = async () => {
    try {
      const childrenResponse = await axios.get("http://localhost:8888/APIS/showallchildren");
      const childrenData = childrenResponse.data.children;
      setChildren(childrenData);
      setFilteredChildren(childrenData);

      const parentPromises = childrenData.map((child) =>
        axios
          .get(`http://localhost:8888/APIS/getPerent/${child.parent_id}`)
          .then((response) => ({
            childId: child.child_id,
            parentName: response.data.users[0]?.husbandName || "غير محدد",
          }))
      );

      const vaccinePromises = childrenData.map((child) =>
        axios
          .get(`http://localhost:8888/APIS/vaccineschild/${child.child_id}`)
          .then((response) => ({
            childId: child.child_id,
            details: response.data.users[0],
          }))
      );

      const nextAgePromises = childrenData.map((child) =>
        axios
          .get(`http://localhost:8888/APIS/getNextAge/${child.child_id}`)
          .then((response) => ({
            childId: child.child_id,
            nextAge: response.data.nextAge,
          }))
      );

      const nextDatePromises = childrenData.map((child) =>
        axios
          .get(`http://localhost:8888/APIS/getChildAgeAndVaccine/${child.child_id}`)
          .then((response) => ({
            childId: child.child_id,
            nextVaccineDate: response.data.nextVaccineDate,
          }))
      );

      const appointmentPromises = childrenData.map((child) =>
        axios
          .get(`http://localhost:8888/APIS/getFutureAppointmentsByChildId/${child.child_id}`)
          .then((response) => ({
            childId: child.child_id,
            appointments: response.data, 
          }))
      );
const parentResults = await Promise.all(parentPromises);
      const vaccineResults = await Promise.all(vaccinePromises);
      const nextAgeResults = await Promise.all(nextAgePromises);
      const nextDateResults = await Promise.all(nextDatePromises);
      const appointmentResults = await Promise.all(appointmentPromises);

      const parentsMap = parentResults.reduce(
        (acc, { childId, parentName }) => ({ ...acc, [childId]: parentName }),
        {}
      );
      const vaccineMap = vaccineResults.reduce(
        (acc, { childId, details }) => ({ ...acc, [childId]: details }),
        {}
      );
      const nextAgeMap = nextAgeResults.reduce(
        (acc, { childId, nextAge }) => ({ ...acc, [childId]: nextAge }),
        {}
      );
      const nextDateMap = nextDateResults.reduce(
        (acc, { childId, nextVaccineDate }) => ({ ...acc, [childId]: nextVaccineDate }),
        {}
      );
      const appointmentMap = appointmentResults.reduce(
        (acc, { childId, appointments }) => ({ ...acc, [childId]: appointments }),
        {}
      );

      setParents(parentsMap);
      setVaccineDetails(vaccineMap);
      setNextVaccine(nextAgeMap);


    
      setNextVaccineDate(nextDateMap);


      setFutureAppointments(appointmentMap);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const applyFilters = () => {
    const filtered = children.filter((child) => {
      const parentName = parents[child.child_id] || "";
      const childFullName = `${child.name} ${parentName}`;
      return (
        child.name.includes(filters.name) ||
        parentName.includes(filters.name) ||
        childFullName.includes(filters.name)
      );
    });
    setFilteredChildren(filtered);
  };

  return (
    <div className="app-container">

      <h1 className="header">تفاصيل طعومات الأطفال</h1>
      <div className="filters-container">
        <div className="filter-item">
          <label>
            <FaChild /> اسم الطفل أو الأب:
          </label>
          <input
            type="text"
            name="name"
            style={{ marginBottom: "20px", borderRadius: "5px" }}
            value={filters.name}
            onChange={(e) => setFilters({ ...filters, name: e.target.value })}
          />
        </div>
        <button className="filter-buttonn" onClick={applyFilters}>
          <FaSearch style={{ marginLeft: "20px" }} /> بحث
        </button>
      </div>
      {loading ? (
        <div className="loading">جاري تحميل البيانات...</div>
      ) : (
        <div className="table-container">
          <table className="results-table">
            <thead>
              <tr>
                <th>الاسم</th>
                <th>حديث الولادة</th>
                <th>الشهر الأول</th>
                <th>الشهر الثاني</th>
                <th>الشهر الرابع</th>
                <th>الشهر السادس</th>
                <th>السنة الأولى</th>
                <th>السنة والنصف</th>
                <th>الست سنوات</th>
                <th>الخمسة عشرة سنة</th>
                <th>الطعم القادم</th>
                <th>تاريخ الطعم القادم</th>
              </tr>
            </thead>
            <tbody>
              {filteredChildren.length > 0 ? (
                filteredChildren.map((child) => {
                  const appointments = futureAppointments[child.child_id] || [];
                  const appointment = appointments.find((appt) => appt.reason === "طعم");
                  const isFutureAppointment = appointment !== undefined;
                  const nextDate = isFutureAppointment
                  ? formatDate(appointment.appointment_day)
                  : nextVaccineDate[child.child_id] === "لا يوجد" 
                    ? "لا يوجد" 
                    : formatDate(nextVaccineDate[child.child_id]);
                
                
                  return (
                    <tr key={child.child_id}>
                      <td>
                        {child.name}  {parents[child.child_id]}
                      </td>
                     
                    {[
                      "month0",
                      "month1",
                      "month2",
                      "month4",
                      "month6",
                      "month12",
                      "month18",
                      "year6",
                      "year15",
                    ].map((key) => (
                      <td key={key}>
                        {vaccineDetails[child.child_id]?.[key] === 1 ? (
                          <FaCheckCircle style={{ color: "blue" }} />
                        ) : (
                          <FaTimesCircle style={{ color: "red" }} />
                        )}
                      </td>
                    ))}

                      <td>
                        {nextVaccine[child.child_id]
                          ? formatVaccineText(nextVaccine[child.child_id])
                          : "لا يوجد"}
                      </td>
                      <td
                        style={{
                          backgroundColor: isFutureAppointment ? "lightgreen" : "transparent",
                        }}
                      >
                        {nextDate}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="12" className="no-data">
                    لا توجد بيانات مطابقة
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default VaccineDoctor;
