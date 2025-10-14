import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./DoctorDetails.css";

function DoctorDetails() {
  const location = useLocation();
  const navigate = useNavigate();
  const { doctor } = location.state;

  const goToBookAppointment = () => {
    // save doctor in sessionStorage
    sessionStorage.setItem("selectedDoctor", JSON.stringify(doctor));
    // navigate to Book Appointment page
    navigate("/book");
  };

  return (
    <div className="doctor-details">
      <h2>{doctor.name}</h2>
      <img src={doctor.image} alt={doctor.name} />
      <p>{doctor.designation}</p>

      <div className="doctor-bio">
        <h5 style={{ fontFamily: "revert-layer", color: "green" }}>
          Overview on {doctor.name}
        </h5>
        <p>{doctor.overview}</p>
        <button className="book-appointment" onClick={goToBookAppointment}>
          Book Appointment
        </button>
      </div>
    </div>
  );
}

export default DoctorDetails;
