import React, { useRef, useEffect, useState } from "react";
import "./Doctors.css";
import { useNavigate } from "react-router-dom";

function Doctors() {
  const containerRef = useRef(null);
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);

  // Fetch doctors.json once component loads
  useEffect(() => {
    fetch("/doctors.json") // from public folder
      .then((res) => res.json())
      .then((data) => setDoctors(data))
      .catch((err) => console.error("Error loading doctors:", err));
  }, []);

  const scrollLeft = () => {
    containerRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    containerRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  const goToDoctorDetails = (doctor) => {
    navigate(`/doctor/${doctor.id}`, { state: { doctor } });
  };

  const goToBookAppointment = (doctor) => {
    // ✅ Save doctor into sessionStorage before navigating
    sessionStorage.setItem("selectedDoctor", JSON.stringify(doctor));
    navigate("/book");
  };

  return (
    <section className="doctors-section">
      <div className="section-header">
        <h2>Our Expert Doctors</h2>
        <p>We have some of the best specialty doctors from around the world...</p>
      </div>

      <div className="doctors-wrapper">
        <button className="scroll-btn left" onClick={scrollLeft}>
         &larr; {/*  //left arrow */}
        </button>
        <div className="doctors-container" ref={containerRef}>
          {doctors.map((doc) => (
            <div
              className="doctor-card"
              key={doc.id}
              onClick={() => goToDoctorDetails(doc)} // navigate to doctor detail
            >
              <img src={doc.image} alt={doc.name} />
              <h3>{doc.name}</h3>
              <p>{doc.designation}</p>
              <button
                className="book-appointment"
                onClick={(e) => {
                  e.stopPropagation(); // prevent card click
                  goToBookAppointment(doc); //  now saves correct doctor
                }}
              >
                Book Appointment
              </button>
            </div>
          ))}
        </div>
        <button className="scroll-btn right" onClick={scrollRight}>
          &rarr;
        </button>
      </div>
    </section>
  );
}

export default Doctors;
