import React, { useState } from "react";
import axios from "axios";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [step, setStep] = useState(1);
  const [message, setMessage] = useState("");

  const handleSendCode = async () => {
    if (!email) {
      setMessage("الرجاء إدخال البريد الإلكتروني");
      return;
    }
    
    try {
      const response = await axios.post("http://localhost:8888/APIS/send-verification-code", { email });
      if (response.status === 200) {
        setMessage("تم إرسال رمز التحقق إلى بريدك الإلكتروني");
        setStep(2);  
      }
    } catch (error) {
      setMessage("حدث خطأ أثناء إرسال رمز التحقق");
    }
  };

  const handleVerifyCode = async () => {
    if (!verificationCode) {
      setMessage("الرجاء إدخال رمز التحقق");
      return;
    }

    try {
      const response = await axios.post("http://localhost:8888/APIS/verify-code", { email, verificationCode });
      if (response.status === 200) {
        setMessage("تم التحقق بنجاح. يمكنك الآن تغيير كلمة المرور");
        setStep(3);  
      }
    } catch (error) {
      setMessage("رمز التحقق غير صحيح");
    }
  };

  const handleChangePassword = async () => {
    if (!newPassword) {
      setMessage("الرجاء إدخال كلمة المرور الجديدة");
      return;
    }

    try {
      const response = await axios.post("http://localhost:8888/APIS/change-password", { email, newPassword });
      if (response.status === 200) {
        setMessage("تم تغيير كلمة المرور بنجاح");
      }
    } catch (error) {
      setMessage("حدث خطأ أثناء تغيير كلمة المرور");
    }
  };

  return (
    <div className="forgot-password-container">
      {step === 1 && (
        <div>
          <h2>نسيت كلمة المرور</h2>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="أدخل بريدك الإلكتروني"
          />
          <button onClick={handleSendCode}>إرسال رمز التحقق</button>
        </div>
      )}

      {step === 2 && (
        <div>
          <h2>أدخل رمز التحقق</h2>
          <input
            type="text"
            value={verificationCode}
            onChange={(e) => setVerificationCode(e.target.value)}
            placeholder="أدخل رمز التحقق"
          />
          <button onClick={handleVerifyCode}>تحقق</button>
        </div>
      )}

      {step === 3 && (
        <div>
          <h2>تغيير كلمة المرور</h2>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="أدخل كلمة المرور الجديدة"
          />
          <button onClick={handleChangePassword}>تغيير كلمة المرور</button>
        </div>
      )}

      {message && <p>{message}</p>}
    </div>
  );
};

export default ForgotPassword;
