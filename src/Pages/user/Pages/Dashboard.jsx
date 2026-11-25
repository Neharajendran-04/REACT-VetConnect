import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaPaw,
  FaBell,
  FaCalendarAlt,
  FaUser,
  FaSearch,
  FaArrowRight,
  FaClock,
  FaSyringe,
  FaHeart,
} from "react-icons/fa";
import DashboardSidebar from "../../../Components/DashboardSidebar";
import "./Dashboard.css";
import { getPetsApi } from "../../../services/apiServices";

function Dashboard() {
  const [pets, setPets] = useState([])
  const loggedInUser = JSON.parse(
    localStorage.getItem("loggedInUser") || "null"
  );
  
  const getPets = async() => {
    try{
      const response = await getPetsApi(loggedInUser.id)
    setPets(response.data)
    console.log(response);
  }catch(error){
    console.error("Failed to fetch pets:", error);
  }
    


  }
  useEffect(()=> {
    if(loggedInUser){
          getPets()
    }

 },[])

  const fullname = loggedInUser?.fullname || "Pet Parent";

  return (
    <div className="vc-dashboard">
      <DashboardSidebar />

      <main className="vc-dashboard-main">

        <header className="vc-header">
          <div>
            <h1>
            Welcome back, <span className="header-name">{fullname}</span>! 🐾
            </h1>
          </div>

          <div className="vc-header-right">
            <button className="vc-notification" aria-label="Notifications">
              <FaBell />
            </button>

            <div className="vc-user-info">
              <div className="vc-avatar">
                {fullname.charAt(0).toUpperCase()}
              </div>

              <div>
                <strong>{fullname}</strong>
                <small>Pet Owner</small>
              </div>
            </div>
          </div>
        </header>

        {/* Welcome banner */}
        <section className="vc-welcome-banner">
          <div>
            <span className="vc-banner-label">YOUR PET CARE SPACE</span>
            <h2>Every paw deserves the best care.</h2>
            <p>Keep track of your pets, appointments, and health records in one place.</p>

            <Link to="/user/appointments/book" className="vc-banner-button">
              Book an Appointment <FaArrowRight />
            </Link>
          </div>

          <div className="vc-banner-paw">
            <FaPaw />
          </div>
        </section>

        {/* Summary cards */}
        <section className="vc-stats-grid">
          <div className="vc-stat-card">
            <div className="vc-stat-icon pets-icon">
              <FaPaw />
            </div>
            <div>
              <span>Registered Pets</span>
              <h3>2</h3>
            </div>
          </div>

          <div className="vc-stat-card">
            <div className="vc-stat-icon appointment-icon">
              <FaCalendarAlt />
            </div>
            <div>
              <span>Appointments</span>
              <h3>3</h3>
            </div>
          </div>

          <div className="vc-stat-card">
            <div className="vc-stat-icon vaccine-icon">
              <FaSyringe />
            </div>
            <div>
              <span>Vaccines Due</span>
              <h3>1</h3>
            </div>
          </div>

          <div className="vc-stat-card">
            <div className="vc-stat-icon records-icon">
              <FaHeart />
            </div>
            <div>
              <span>Health Records</span>
              <h3>12</h3>
            </div>
          </div>
        </section>

        {/* Main content */}
        <section className="vc-dashboard-grid">

          {/* Pet overview */}
          <div className="vc-dashboard-card">
            <div className="vc-card-heading">
              <div>
                <h2>Your Pets</h2>
                <p>Your furry family members</p>
              </div>

              <Link to="/user/pets">View all <FaArrowRight /></Link>
            </div>

            
<div className="vc-pets-grid">
  {pets.slice(0, 3).map((pet) => (
    <div className="vc-pet-card" key={pet.id}>
      <img src={pet.image} alt={pet.name} />
      <h3>{pet.name}</h3>
      <p>{pet.breed || pet.species}</p>
      <span className="vc-pet-status">Healthy</span>
    </div>
  ))}

  {pets.length < 3 && (
    <Link
      to="/user/pets"
      className={`vc-add-pet-card ${
        pets.length === 1
          ? "vc-add-pet-wide"
          : pets.length === 0
          ? "vc-add-pet-full"
          : ""
      }`}
    >
      <FaPaw />
      <h3>Add a Pet</h3>
      <p>Register another furry family member</p>
      <span>+ Add Pet</span>
    </Link>
  )}
</div>

          </div>

          <div className="vc-dashboard-card">
            <div className="vc-card-heading">
              <div>
                <h2>Care Reminders</h2>
                <p>Don't forget their daily care</p>
              </div>
            </div>

            <div className="vc-reminder-item">
              <div className="vc-reminder-icon">
                <FaSyringe />
              </div>
              <div>
                <h4>Vaccination</h4>
                <p>Bella's next vaccine</p>
                <small>Due in 5 days</small>
              </div>
            </div>

            <div className="vc-reminder-item">
              <div className="vc-reminder-icon">
                <FaClock />
              </div>
              <div>
                <h4>Regular Checkup</h4>
                <p>Schedule a health visit</p>
                <small>Recommended</small>
              </div>
            </div>
          </div>
        </section>

        {/* Appointments */}
        <section className="vc-dashboard-card vc-appointments-card">
          <div className="vc-card-heading">
            <div>
              <h2>Upcoming Appointments</h2>
              <p>Stay updated with your pet's visits</p>
            </div>

            <Link to="/user/appointments">
              View appointments <FaArrowRight />
            </Link>
          </div>

          <div className="vc-appointment-item">
            <div className="vc-appointment-date">
              <span>NOV</span>
              <strong>12</strong>
            </div>

            <div className="vc-appointment-details">
              <h3>Bella's General Checkup</h3>
              <p>Dr. Emily Carter · General Consultation</p>
              <small><FaClock /> 10:30 AM</small>
            </div>

            <span className="vc-appointment-status">Upcoming</span>
          </div>
        </section>

        {/* Quick actions */}
        <section className="vc-quick-section">
          <div className="vc-card-heading">
            <div>
              <h2>Quick Actions</h2>
              <p>What would you like to do today?</p>
            </div>
          </div>

          <div className="vc-quick-grid">
            <Link to="/user/find-vet" className="vc-quick-card">
              <FaSearch />
              <div>
                <h3>Find a Vet</h3>
                <p>Discover veterinarians</p>
              </div>
              <FaArrowRight />
            </Link>

            <Link to="/user/appointments/book" className="vc-quick-card">
              <FaCalendarAlt />
              <div>
                <h3>Book Appointment</h3>
                <p>Schedule a pet visit</p>
              </div>
              <FaArrowRight />
            </Link>

            <Link to="/user/profile" className="vc-quick-card">
              <FaUser />
              <div>
                <h3>My Profile</h3>
                <p>Manage your account</p>
              </div>
              <FaArrowRight />
            </Link>
          </div>
        </section>

        <footer className="vc-dashboard-footer">
          © 2026 VetConnect. Caring for pets, together.
        </footer>

      </main>
    </div>
  );
}

export default Dashboard;