import React, { useEffect, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaStar, FaMapMarkerAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import { getVetsApi } from "../services/apiServices";
import "./Doctors.css";

function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await getVetsApi();
        setDoctors(response.data);
      } catch (error) {
        console.error("Failed to fetch veterinarians:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  return (
    <section className="doctors-section" id="doctors">
      <Container>
        <div className="doctors-heading">
          <span className="doctors-badge">OUR VETERINARIANS</span>

          <h2>Meet Our Trusted Veterinarians</h2>
        </div>

        {loading ? (
          <p className="text-center">Loading veterinarians...</p>
        ) : (
          <Row className="g-4">
            {doctors.slice(0, 4).map((doctor) => (
              <Col md={6} lg={3} key={doctor.id}>
                <div className="doctor-card">

                  <div className="doctor-image-wrapper">
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      className="doctor-image"
                    />

                    <div className="doctor-rating">
                      <FaStar />
                      <span>{doctor.rating}</span>
                    </div>
                  </div>

                  <div className="doctor-info">
                    <h3>{doctor.name}</h3>

                    <p className="doctor-specialization">
                      {doctor.specialty}
                    </p>

                    <p className="doctor-experience">
                      {doctor.experience}
                    </p>

                    <div className="doctor-location">
                      <FaMapMarkerAlt />
                      <span>{doctor.clinic}</span>
                    </div>

                    <p className="doctor-availability">
                      {doctor.availability}
                    </p>

                    <Link
                      to="/login"
                      className="doctor-book-btn"
                    >
                      Book Appointment
                    </Link>
                  </div>

                </div>
              </Col>
            ))}
          </Row>
        )}

        <div className="doctors-footer">
          <Link
            to="/find-vet"
            className="view-doctors-btn"
          >
            View All Veterinarians →
          </Link>
        </div>
      </Container>
    </section>
  );
}

export default Doctors;