import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./book.css";
import success from './images/success.mp4'

function BookAppointment() {
  const [doctor, setDoctor] = useState(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    department: "",
    message: "",
    confirm: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Load selected doctor
    const savedDoctor = sessionStorage.getItem("selectedDoctor");
    if (savedDoctor) {
      try {
        setDoctor(JSON.parse(savedDoctor));
      } catch {
        console.warn("Invalid doctor in sessionStorage");
      }
    }

    // Load logged-in user info
    const savedUser = sessionStorage.getItem("loggedInUser");
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        setFormData((prev) => ({
          ...prev,
          firstName: user.name?.split(" ")[0] || "",
          lastName: user.name?.split(" ")[1] || "",
          email: user.email || "",
          phone: user.phone || "",
        }));
      } catch {
        console.warn("Invalid user in sessionStorage");
      }
    }
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);

    // Show success video
    setSubmitted(true);

    // Redirect to dashboard after 3 seconds
    setTimeout(() => {
      navigate("/dashboard");
    }, 3000);
  };


  // Show success video after submission
  if (submitted) {
    return (
      <div className="success-video-wrapper">
        <video autoPlay muted>
          <source src={success} type="video/mp4" />
        </video>
        <p>Appointment Booked Successfully!!!!</p>
      </div>
    );
  }

  return (
    <div className="book-appointment-wrapper">
      <div className="book-appointment-section">
        <h2 className="form-title">BOOK APPOINTMENT NOW</h2>

        {doctor ? (
          <div className="doctor-details">
            <p>
              <strong>Doctor Name:</strong> <span className="muted">{doctor.name}</span>
            </p>
            <p>
              <strong>Designation:</strong> <span className="muted">{doctor.designation}</span>
            </p>
          </div>
        ) : (
          <p className="no-doctor">No doctor selected. Please choose a doctor.</p>
        )}

        <form className="appointment-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="First Name"
              required
            />
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="Last Name"
              required
            />
          </div>

          <div className="form-row">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              required
            />
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone"
              required
            />
          </div>

          <div className="form-row">
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
            <select
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
            >
              <option value="">Select Time</option>
              <option>09:00 AM</option>
              <option>10:00 AM</option>
              <option>11:00 AM</option>
              <option>02:00 PM</option>
              <option>03:00 PM</option>
              <option>05:00 PM</option>
              <option>06:00 PM</option>
            </select>
          </div>

          <div className="form-row">
            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              required
            >
              <option value="">Select Department</option>
              <option>ORTHOPAEDICS</option>
              <option>ENT</option>
              <option>UROLOGY</option>
            </select>
          </div>

          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Message"
          />

          <div className="form-check">
            <input
              type="checkbox"
              name="confirm"
              checked={formData.confirm}
              onChange={handleChange}
              required
            />
            <label>I confirm that the information given in this form is true</label>
          </div>

          <button type="submit" className="submit-btn" onClick={ () =>{
            console.log(formData);
            
          }}>
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default BookAppointment;
