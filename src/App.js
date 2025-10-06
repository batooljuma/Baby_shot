import React from 'react';
import LoginPage from './pages/LoginPage'; 
import './App.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import SignupPage from './pages/SignupPage';
import ForgotPasswordScreen from './pages/ForgotPasswordScreen';
import resetpassword from './pages/resetpassword';
import Scheduler from './pages/Scheduler';
import HomePage from './pages/HomePage';
import Future_bookings from './pages/Future_bookings';
import Charts from './pages/Charts';
import Sch from './pages/Sch';
import VaccineDetailsDOCTOR from './pages/VaccineDetailsDOCTOR';

import ChildrenSection from './pages/ChildrenSection';

import RegisterChildren from './pages/RegisterChildren';
import CalculaterTochild from './pages/CalculaterTochild';
import VaccineDoctor from './pages/VaccineDoctor';
import ChildBooklet from './pages/ChildBooklet';
import SideEffect from './pages/SideEffect';

import VaccineDetails from './pages/VaccineDetails';
import Timeline from './pages/Timeline';
import ClinicApp from './pages/ClinicApp';

import GPS from './pages/GPS';
import AdminPage from './pages/AdminPage';

import Rating from './pages/Rating';
import ClinicChatPage from './pages/ClinicChatPage';
import MomChatPage from './pages/MomChatPage';
import Future_bookingsForDoctor from './pages/Future_bookingsForDoctor';

import DoctorPage from './pages/DoctorPage';

import NotificationService from './pages/NotificationService';
import ChildBookletforAllChildren from './pages/ChildBookletforAllChildren';
import ChatGroup from './pages/ChatGroup';

import TimelineForallChildren from './pages/TimelineForallChildren';
import Icon1 from './pages/Icon1';
import CommunitiesPage from './pages/CommunitiesPage';
import RatingToAdmin from './pages/RatingToAdmin';



import StatisticsSection from './pages/StatisticsSection';
import Admin_Notification from './pages/Admin_Notification';
import SchedulerScreenFromDoctor from './pages/SchedulerScreenFromDoctor';
import DoctorsSection from './pages/DoctorsSection';

import ChatbotAI from './pages/ChatbotAI';

import YourProfile from './pages/YourProfile';
import MothersSection from './pages/MothersSection';

 
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />  
        <Route path="/ForgotPasswordScreen" element={<ForgotPasswordScreen />} />
     
        <Route path="/reset-password" element={<resetpassword />} />
        <Route path="/Scheduler" element={<Scheduler />} />
        <Route path="/HomePage" element={<HomePage />} />
        <Route path="/Future_bookings" element={<Future_bookings />} />
        <Route path="/Charts" element={<Charts/>} />
        <Route path="/Sch" element={<Sch/>} />
        <Route path="/RegisterChildren" element={<RegisterChildren/>} />
        <Route path="/CalculaterTochild" element={<CalculaterTochild/>} />
        
        <Route path="/ChildBooklet" element={<ChildBooklet/>} />
        <Route path="/SideEffect" element={<SideEffect/>} />
        <Route path="/VaccineDetails" element={<VaccineDetails/>} />
        <Route path="/Timeline" element={<Timeline/>} />
        <Route path="/ClinicApp" element={<ClinicApp/>} />
        <Route path="/GPS" element={<GPS/>} />
        
        <Route path="/TimelineForallChildren" element={<TimelineForallChildren/>} />
        
        <Route path="/ChildBookletforAllChildren" element={<ChildBookletforAllChildren/>} />
        <Route path="/ClinicChatPage" element={<ClinicChatPage/>} />
        <Route path="/MomChatPage" element={<MomChatPage/>} />
        <Route path="/Rating" element={<Rating/>} />
        <Route path="/NotificationService" element={<NotificationService/>} />
        <Route path="/Future_bookingsForDoctor" element={<Future_bookingsForDoctor/>} />
        <Route path="/AdminPage" element={<AdminPage/>} />
        
        <Route path="/VaccineDoctor" element={<VaccineDoctor/>} />
        
        <Route path="/YourProfile" element={<YourProfile/>} />

        <Route path="/Icon1" element={<Icon1/>} />

        <Route path="/ChatbotAI" element={<ChatbotAI/>} />

        <Route path="/ChatGroup" element={<ChatGroup/>} />
        <Route path="/DoctorPage" element={<DoctorPage/>} />
        
        <Route path="/VaccineDetailsDOCTOR" element={<VaccineDetailsDOCTOR/>} />
        <Route path="/ChildrenSection" element={<ChildrenSection/>} />
        
        <Route path="/MothersSection" element={<MothersSection/>} />
        <Route path="/Admin_Notification" element={<Admin_Notification/>} />
        <Route path="/DoctorsSection" element={<DoctorsSection/>} />
        <Route path="/StatisticsSection" element={<StatisticsSection/>} />
        
        <Route path="/CommunitiesPage" element={<CommunitiesPage/>} />
        
        <Route path="/SchedulerScreenFromDoctor" element={<SchedulerScreenFromDoctor/>} />
        
        <Route path="/RatingToAdmin" element={<RatingToAdmin/>} />

      </Routes>
    </Router>
  );}

export default App;
