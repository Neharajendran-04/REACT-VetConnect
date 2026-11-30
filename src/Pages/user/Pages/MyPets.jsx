
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaPaw,FaBell, FaPlus, FaSearch, FaMars, FaVenus, FaEllipsisH,  FaHeartbeat, FaCalendarCheck, FaArrowRight } from "react-icons/fa";
import "./MyPets.css";
import DashboardSidebar from "../../../Components/DashboardSidebar";
import {
  getPetsApi,
  getAppointmentsApiByUserId
} from "../../../services/apiServices";


function MyPets() {

  const [pets, setPets] = useState([])
  const [appointments, setAppointments] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const loggedInUser = JSON.parse(
    localStorage.getItem("loggedInUser") || "null"
  );

  const getPets = async () => {
    try {
      const response = await getPetsApi(loggedInUser.id)
      setPets(response.data)
      console.log(response);
    } catch (error) {
      console.error("Failed to fetch pets:", error);
    }
  }
  const getAppointments = async () => {
    try {
      const response = await getAppointmentsApiByUserId(loggedInUser.id);
      setAppointments(response.data);
      console.log(response);
    } catch (error) {
      console.error("Failed to fetch appointments:", error);
    }
  };

  const upcomingVisits = appointments.filter(
  (appointment) =>
    (appointment.status === "Pending" ||
      appointment.status === "Confirmed") &&
    new Date(appointment.appointmentDate) >= new Date()
);
  const filteredPets = pets.filter((pet) =>
    pet.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    if (loggedInUser) {
      getPets()
      getAppointments()
    }
  }, [])

  return (
    <div className="vc-pets-layout">
      <DashboardSidebar />
      <main className="vc-pets-main">
        <header className="vc-pets-header">
          <div>
            <p className="vc-pets-header-greeting">Pet Parent Portal</p>
            <h1>My Pets</h1>
            <p className="vc-pets-header-subtitle">
              Keep your furry family members’ information organized.
            </p>
          </div>

          <div className="vc-pets-header-actions">
            

            <div className="vc-pets-user">
              <div className="vc-pets-user-avatar">
                {loggedInUser?.fullname?.charAt(0)?.toUpperCase() || "P"}
              </div>

              <div>
                <strong>{loggedInUser?.fullname || "Pet Parent"}</strong>
                <small>Pet Owner</small>
              </div>
            </div>
          </div>
        </header>

        <section className="vc-pets-welcome">
          <div>
            <span className="vc-pets-welcome-label">YOUR PET FAMILY</span>
            <h2>Every pet deserves the best care.</h2>
            <p>
              Manage your pets’ profiles and keep track of their health
              and appointments in one place.
            </p>
          </div>
          <div className="vc-pets-welcome-icon">
            <FaPaw />
          </div>
        </section>

        <section className="vc-pets-overview">
          <div className="vc-pets-overview-card">
            <div className="vc-pets-overview-icon">
              <FaPaw />
            </div>
            <div>
              <span>Total Pets</span>
              <strong>{pets.length}</strong>
            </div>
          </div>

          <div className="vc-pets-overview-card">
            <div className="vc-pets-overview-icon green">
              <FaCalendarCheck />
            </div>
            <div>
              <span>Upcoming Visits</span>
              <strong>{upcomingVisits.length}</strong>
            </div>
          </div>
        </section>

        <section className="vc-pets-section">
          <div className="vc-pets-section-heading">
            <div>
              <h2>My Pet Profiles</h2>
              <p>View and manage your registered pets.</p>
            </div>

            <Link to={'/user/pets/add-pet'} className="vc-pets-add-button" type="button">
              <FaPlus />
              Add New Pet
            </Link>
          </div>

          <div className="vc-pets-toolbar">
            <div className="vc-pets-search">
              <FaSearch />
              <input
                type="text"
                placeholder="Search pets by name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <span className="vc-pets-count">
              Showing {filteredPets.length} {filteredPets.length === 1 ? "pet" : "pets"}
            </span>
          </div>

          <div className="vc-pets-grid">
            {filteredPets.map((pet) => (
              <article className="vc-pets-card" key={pet.id}>
                <div className={`vc-pets-card-top ${pet.color}`}>
                  <button className="vc-pets-more-button" type="button">
                    <FaEllipsisH />
                  </button>

                  <div className="vc-pets-photo">
                    <img
                      src={pet.image}
                      alt={pet.name}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                    <FaPaw className="vc-pets-photo-fallback" />
                  </div>
                </div>

                <div className="vc-pets-card-content">
                  <div className="vc-pets-name-row">
                    <div>
                      <h3>{pet.name}</h3>
                      <span className="vc-pets-breed">
                        {pet.breed}
                      </span>
                    </div>

                    <span className="vc-pets-species">
                      {pet.species}
                    </span>
                  </div>

                  <div className="vc-pets-details">
                    <div>
                      <span>Age</span>
                      <strong>
                        {new Date().getFullYear() - new Date(pet.dob).getFullYear()} years
                      </strong>
                    </div>
                    <div>
                      <span>Gender</span>
                      <strong>
                        {pet.gender === "Male" ? <FaMars /> : <FaVenus />}
                        {pet.gender}
                      </strong>
                    </div>
                    <div>
                      <span>Weight</span>
                      <strong>{pet.weight}</strong>
                    </div>
                  </div>



                  <div className="vc-pets-card-actions">
                    <Link
                      to={`/user/pets/${pet.id}`}
                      className="vc-pets-details-button"
                    >
                      View Details
                      <FaArrowRight />
                    </Link>

                    <Link
                      to="/user/appointments/book"
                      className="vc-pets-book-button"
                    >
                      Book Visit
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}

export default MyPets;
