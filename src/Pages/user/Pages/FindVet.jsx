
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaSearch, FaMapMarkerAlt, FaStar, FaClock, FaArrowRight,
  FaArrowLeft, FaPaw,
} from "react-icons/fa";

import "./FindVet.css";
import DashboardSidebar from "../../../Components/DashboardSidebar";
import { getVetsApi } from "../../../services/apiServices";

function FindVeterinarian({ isDashboard = false }) {
  const navigate = useNavigate();
  const [veterinarians, setVeterinarians] = useState([]);
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("All");

  useEffect(() => {
    getVetsApi()
      .then((response) => {
        setVeterinarians(Array.isArray(response.data) ? response.data : []);
      })
      .catch((error) =>
        console.error("Failed to fetch veterinarians:", error)
      );
  }, []);

  const getAvailability = (availability) => {
    const status = availability?.trim().toLowerCase();

    if (
      status === "available" ||
      status === "available today" ||
      status === "available tomorrow"
    ) {
      return "Available";
    }

    if (status === "fully booked") {
      return "Fully Booked";
    }

    return "Unavailable";
  };

  const specialties = [
    "All",
    ...new Set(veterinarians.map((doctor) => doctor.specialty).filter(Boolean)),
  ];

  const term = search.trim().toLowerCase();

  const filtered = veterinarians.filter(
    (doctor) =>
      (specialty === "All" || doctor.specialty === specialty) &&
      [doctor.name, doctor.specialty, doctor.clinic].some((value) =>
        value?.toLowerCase().includes(term)
      )
  );

  return (
    <div className="vc-vet-page">
      {isDashboard && <DashboardSidebar />}

      <main className="vc-vet-main">
        {!isDashboard && (
          <button type="button" className="vc-vet-back-btn" onClick={() => navigate(-1)}>
            <FaArrowLeft /> Back
          </button>
        )}

        <header className="vc-vet-hero">
          <h1>Find a veterinarian</h1>
          <p>The right care for your furry friend.</p>

          <div className="vc-vet-search-box">
            <FaSearch />
            <input
              type="text"
              aria-label="Search veterinarians"
              placeholder="Search by name, specialty or clinic"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <FaPaw className="vc-vet-hero-paw" />
        </header>

        <div className="vc-vet-chips">
          {specialties.map((item) => (
            <button
              type="button"
              key={item}
              className={specialty === item ? "active" : ""}
              onClick={() => setSpecialty(item)}
            >
              {item === "All" ? "All specialties" : item}
            </button>
          ))}
        </div>

        <p className="vc-vet-count">
          {filtered.length} {filtered.length === 1 ? "veterinarian" : "veterinarians"} found
        </p>

        <div className="vc-vet-grid">
          {filtered.map((doctor) => {
            const availability = getAvailability(doctor.availability);
            const canBook = availability === "Available";

            return (
              <article className="vc-vet-card" key={doctor.id}>
                <div className="vc-vet-card-top">
                  <span className="vc-vet-rating">
                    <FaStar /> {doctor.rating} <small>({doctor.reviews})</small>
                  </span>
                </div>

                <img className="vc-vet-photo" src={doctor.image} alt={doctor.name} />

                <div className="vc-vet-card-info">
                  <h2>{doctor.name}</h2>
                  <span className="vc-vet-specialty">{doctor.specialty}</span>

                  <div className="vc-vet-facts">
                    <p><FaMapMarkerAlt /> {doctor.clinic}</p>
                    <p><FaClock /> {doctor.experience}</p>
                  </div>

                  <span
                    className={`vc-vet-availability ${
                      availability === "Available"
                        ? "available"
                        : availability === "Fully Booked"
                        ? "fully-booked"
                        : "unavailable"
                    }`}
                  >
                    {availability}
                  </span>

                  {isDashboard ? (
                    canBook ? (
                      <Link
                        to={`/user/appointments/book/${doctor.id}`}
                        className="vc-vet-book-btn"
                      >
                        Book appointment <FaArrowRight />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        className="vc-vet-book-btn"
                        disabled
                        style={{
                          background: "#dce5e1",
                          color: "#7b8983",
                          cursor: "not-allowed",
                        }}
                      >
                        {availability === "Fully Booked"
                          ? "Fully Booked"
                          : "Currently Unavailable"}
                      </button>
                    )
                  ) : (
                    <Link to="/login" className="vc-vet-book-btn">
                      Book appointment <FaArrowRight />
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="vc-vet-empty">
            <FaSearch />
            <h3>No veterinarians found</h3>
            <p>Try a different name or specialty.</p>
          </div>
        )}

        <footer className="vc-vet-footer">
          © 2026 VetConnect. Caring for pets, together.
        </footer>
      </main>
    </div>
  );
}

export default FindVeterinarian;
