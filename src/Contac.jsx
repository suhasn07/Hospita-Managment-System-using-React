import React from "react";
import "./Contact.css";
import { FaEnvelope, FaPhone, FaHome } from "react-icons/fa";

const Contact = () => {
  const handleBookAppointment = () => {
    const doctorsSection = document.querySelector(".doctors-section");
    if (doctorsSection) {
      doctorsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="contact-container">
      <div className="contact-center">
        {/* Book Appointment */}
        <div className="contact-column">
          <button className="contact-btn" onClick={handleBookAppointment}>
            BOOK APPOINTMENT NOW
          </button>
        </div>

        {/* Get in Touch */}
        <div className="contact-column">
          <h3>GET IN TOUCH</h3>
          <div className="contact-info">
            <p id="address">
              <FaHome /> MEDCARE Speciality Hospital <br />
              #641/17/1/3, Kodigehalli Main Road, Sahakarnagar, Bangalore - 560 092
            </p>
            <p>
              <FaEnvelope />{" "}
              <a href="mailto:info@medcarehospital.in">
                info@medcarehospital.in
              </a>
            </p>
            <p>
              <FaPhone />{" "}
              <a href="tel:8929263273">8929263273</a>,{" "}
              <a href="tel:08049557366">080-49557366</a>, <br />
              <a href="tel:08041127524">080-41127524</a>,{" "}
              <a href="tel:+919611934655">+91-9611934655</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
