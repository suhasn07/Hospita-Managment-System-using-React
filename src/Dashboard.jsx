import React, { useRef } from "react";
import "./Navbar.css";
import Services from "./Services";
import Doctors from "./Doctors"; 
import Contact from "./Contac";
import About from "./About";

const images = [
  "https://cdn.dribbble.com/userupload/43093613/file/still-1380c03db35dd3d5e213bf45f5f6a766.png?resize=400x250",
  "https://cdn.dribbble.com/userupload/16523243/file/original-fd7ffa39e05f3df6ca5bcca6b05f7fbd.jpg?resize=400x250",
  "https://cdn.dribbble.com/userupload/13087515/file/original-2823c06d59bc5f87a92f238b183f7c9d.png?resize=400x250",
  "https://cdn.dribbble.com/userupload/14529241/file/original-3202dc0738d3f5e6d80f34ca18df10cd.jpg?resize=400x250",
  "https://cdn.dribbble.com/userupload/43359072/file/original-57b6d844490aeb00ac4dc880a50f99a3.png?resize=400x250"
];

const Navbar = () => {
  const homeRef = useRef(null);
  const servicesRef = useRef(null);
  const doctorsRef = useRef(null);
  const contactRef = useRef(null);
  const aboutRef = useRef(null);

  const scrollToSection = (ref) => {
    ref.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <ul>
          <li onClick={() => scrollToSection(homeRef)}>Home</li>
          <li onClick={() => scrollToSection(servicesRef)}>Services</li>
          <li onClick={() => scrollToSection(doctorsRef)}>Doctors</li>
          <li onClick={() => scrollToSection(aboutRef)}>About Us</li>
          <li onClick={() => scrollToSection(contactRef)}>Contact</li>
        </ul>
      </nav>

      {/* Home Section */}
     <section ref={homeRef} className="home-section">
  <div className="home-content">
    <h1>Welcome to MedCare Speciality Hospital</h1>
    <h2>Your Trusted Partner in Health Since 2014</h2>
    <p>
      At <strong>Medcare Speciality Hospital</strong>, we combine advanced medical technology with compassionate care. 
      Our team of experienced specialists is dedicated to providing personalized treatment and ensuring your well-being.
    </p>
    <p className="home-quote">
      "Committed to Excellence. Focused on You."
    </p>
  </div>
</section>


      {/* Auto-scrolling Banner */}
      <section className="scroll-container">
        <div className="scroll-content">
          {images.concat(images).map((src, index) => (
            <img key={index} src={src} alt={`slide-${index}`} />
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section ref={servicesRef} className="services-section">
        <Services />
      </section>

      {/* Doctors Section */}
      <section ref={doctorsRef} className="doctors-section">
        <Doctors />
      </section>

      

      {/* About Section */}
      <section ref={aboutRef} className="about-section">
        <div className="info-container">
          <About/>
        </div>
      </section>

      {/* Contact Section */}
      <section ref={contactRef} className="contact-section">
        <Contact/>
      </section>
    </div>
  );
};

export default Navbar;
