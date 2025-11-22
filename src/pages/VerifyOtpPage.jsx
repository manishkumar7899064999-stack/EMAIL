import axios from 'axios';
import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';





function VerifyOtpPage() {
    const [otp, setOtp] = useState("");

    //uselocation = recevie data sent from the previous page.
    const location = useLocation();
    const navigate = useNavigate();

    //email recevied from login page
    const email = location.state?.email;

  // if user open this page directly, redirect back login
  if(!email) {
    navigate("/");
  }

  const handleVerifyOtp = async () => {
    try{
      await axios.post("http://localhost:5000/api/auth/verify-otp", {
      email,
      otp,
      });

      alert("OTP verified");

      //navigate to reset password page
      navigate("/reset-password", { state: {email} });
    }catch (error) {
      console.error("OTP verification failed", error);
      alert("Invalid or expired OTP");
    }
  };














  return (
    <div>
        <h2> verify OTP</h2>
        <p> Enter the OTP sent to <b>{email}</b></p>
        
        <input
        placeholder= "Enter OTP"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
        />
        <br/><br />

        <button onClick={handleVerifyOtp}>verify OTP </button>
      
    </div>
  );
}

export default VerifyOtpPage;








