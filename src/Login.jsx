import React, { useState, useRef } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom"; 
import fornt from './images/front.jpeg';
import loadingVideo from './images/Loading.mp4';

const Login = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  const navigate = useNavigate();
  const inputRefs = useRef([]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const sendOtp = () => {
    if (!form.email) return alert("Enter your email to receive OTP");
    setOtpSent(true);
    alert("OTP sent to your email!");
  };

  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return; // Only digits
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) inputRefs.current[index + 1].focus();

    if (newOtp.every((d) => d !== "")) {
      setLoading(true); // Show video

      const userData = { name: form.name, email: form.email, phone: form.phone };
      sessionStorage.setItem("loggedInUser", JSON.stringify(userData));

      console.log(form.name,form.email,form.phone,otp);
      
    }
  };

  const handleVideoEnd = () => {
    setFadeOut(true); // Start fade-out animation
    setTimeout(() => navigate("/dashboard"), 5); // After fade completes, go to dashboard
  };

  return (
    <div className="container">
      {loading ? (
        <div className={`video-screen ${fadeOut ? "fade-out" : ""}`}>
          <video
            src={loadingVideo}
            autoPlay
            muted
            className="loading-video"
            onEnded={handleVideoEnd}
          />
        </div>
      ) : (
        <>
          <div className="left">
            <h1>HOSPITAL</h1>
            <p>Management Service</p>

            <input type="text" name="name" placeholder="Name" value={form.name} onChange={handleChange}/>
            <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange}/>
            <input type="tel" name="phone" maxLength={10} placeholder="Phone" value={form.phone} onChange={handleChange}/>

            {!otpSent ? (
              <button onClick={sendOtp}>Send OTP</button>
            ) : (
              <div className="otp-container">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    type="text"
                    maxLength="1"
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    ref={(el) => (inputRefs.current[index] = el)}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="right">
            <img src={fornt} alt="Hospital Logo" className="front-image"/>
            <p>Welcome to Medcare</p>
          </div>
        </>
      )}
    </div>
  );
};

export default Login;
