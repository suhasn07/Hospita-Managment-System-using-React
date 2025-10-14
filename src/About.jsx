import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about-container">
      <div className="about-intro">
        <h2 className="about-title">About Us</h2>
        <p>
          <strong>Medcare Speciality</strong> is one of the leading
          multi-specialty hospitals located at Sahakar Nagar, Bengaluru. Our team
          consists of highly experienced doctors, surgeons, medical professionals,
          and personnel who go above and beyond the call of duty to provide the
          best healthcare services. We live by the belief that – Every life
          matters. Our primary focus is to provide timely and quality treatment at
          affordable costs.
        </p>
        <p>
          <strong>Medcare Speciality Hospital</strong> was established in 2014 by{" "}
          <strong>Dr. Chikkalingaiah</strong> and <strong>Dr. Narendra Kumar</strong>.
          They envisioned a hospital that would be patient-focused, but most
          importantly cater to improving the health and wellbeing of people. We
          started out as a 20-bed nursing home and have today, grown to be a 50-bed
          multi-specialty hospital. With one of the best Trauma and Emergency
          Department, Laminar OTs, advanced imaging facilities, and fully equipped
          ICUs, we are committed to delivering high-quality patient care using the
          latest cutting-edge technologies.
        </p>
        <p>
          Some of our key specialties include Accident & Emergency Care,
          Cardiology, Orthopaedics, Neurology, ENT, Paediatrics, Nephrology,
          OBG-Gynaecology, Cosmetic Surgery, Diabetes & Endocrinology,
          Gastroenterology, Psychiatry, Diet & Nutrition, among others. We also
          offer special healthcare packages so you can monitor your health on a
          regular basis. At Medcare, the concept of caring and revolution combined
          with state-of-the-art infrastructure has clearly helped us emerge as one
          of the preferred healthcare facilities. We are situated in the heart of
          the city and easily accessible from across the city, surrounding
          districts, and states.
        </p>
        <p>
          You can rest assured that you’re going to get the best treatment, with
          personalized care from an exceptional team of medical professionals.
          Medcare Speciality hospital is strongly committed to setting
          best-practice standards in healthcare services. We are continually
          striving to improve our services and renew trust between patients and
          caregivers.
        </p>
        <p className="about-quote">
          <strong>“Medcare is here, this is your healthcare”</strong>
        </p>
      </div>

      {/* Vision, Mission, Values in one box */}
      <div className="about-vmv-single">
        <div className="about-box-single">
          <h3>OUR VISION</h3>
          <p>
            To constantly strive to promote and advance the health and wellbeing of
            our patients through excellence and accountability in inpatient care. To
            be recognized as a top-quality healthcare provider focussed on delivering
            healthcare with a holistic approach which includes preventive, curative
            and rehabilitative care.
          </p>
          <hr />
          <h3>OUR MISSION</h3>
          <p>
            To deliver superior quality health care with a human touch, in a caring,
            compassionate, and hygienic environment. To serve and enhance the
            quality of health of ailing patients through the effective deployment of
            medical expertise and technology, combined with a focus on affordability,
            accessibility, and availability.
          </p>
          <hr />
          <h3>OUR VALUES</h3>
          <p>
            Quality without compromise; Competence with compassion; Care with
            concern; Cost-effective medical treatment with consistency and
            continuous improvement in skills, services, and technology.
          </p>
        </div>
      </div>

      {/* Progress Bars Section */}
      <div className="about-progress">
        <h3>SOME OF OUR HIGHLIGHTS</h3>
        <div className="progress-item">
          <span>SUCCESS RATE 97%</span>
          <div className="progress-bar">
            <div className="fill" style={{ width: "70%" }}></div>
          </div>
        </div>
        <div className="progress-item">
          <span>HAPPY PATIENTS 98%</span>
          <div className="progress-bar">
            <div className="fill" style={{ width: "75%" }}></div>
          </div>
        </div>
        <div className="progress-item">
          <span>HEALTH CARE 90%</span>
          <div className="progress-bar">
            <div className="fill" style={{ width: "65%" }}></div>
          </div>
        </div>
        <div className="progress-item">
          <span>PATIENT SATISFACTION 95%</span>
          <div className="progress-bar">
            <div className="fill" style={{ width: "72%" }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
