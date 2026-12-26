import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaPaw } from "react-icons/fa";

import DashboardSidebar from "../../../Components/DashboardSidebar";
import "./Dashboard.css";

import {
  getAppointmentsApiByUserId,
  getPetsApi,
  getVetsApi,
} from "../../../services/apiServices";

const formatDay = (date) =>
  new Date(date).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

function Dashboard() {
  const [pets, setPets] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [vets, setVets] = useState([]);

  const loggedInUser = JSON.parse(
    localStorage.getItem("loggedInUser") || "null"
  );

  useEffect(() => {
    if (!loggedInUser) return;

    const load = async (request, save, label) => {
      try {
        const response = await request();
        save(response.data);
      } catch (error) {
        console.error(`Failed to fetch ${label}:`, error);
      }
    };

    load(() => getPetsApi(loggedInUser.id), setPets, "pets");
    load(
      () => getAppointmentsApiByUserId(loggedInUser.id),
      setAppointments,
      "appointments"
    );
    load(() => getVetsApi(), setVets, "vets");
  }, []);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Confirmed visits from today onwards, soonest first
  const upcoming = appointments
    .filter((item) => {
      const date = new Date(item.appointmentDate);
      date.setHours(0, 0, 0, 0);
      return item.status === "Confirmed" && date >= today;
    })
    .sort(
      (a, b) => new Date(a.appointmentDate) - new Date(b.appointmentDate)
    );

  const next = upcoming[0];

  const findById = (list, id) =>
    list.find((item) => String(item.id) === String(id));

  const nextPet = next && findById(pets, next.petId);
  const firstName = loggedInUser?.fullname?.split(" ")[0] || "there";

  const stats = [
    ["Registered pets", pets.length],
    ["Total appointments", appointments.length],
    ["Upcoming", upcoming.length],
  ];

  const shortcuts = [
    ["Find a vet", "Discover veterinarians", "/user/find-vet"],
    ["Book appointment", "Schedule a pet visit", "/user/appointments/book"],
    ["My profile", "Manage your account", "/user/profile"],
  ];

  return (
    <div className="vn-page">
      <DashboardSidebar />

      <main className="vn-main">
        <h1>Hi {firstName}, how are your pets today?</h1>

        <div className="vn-top">
          <section className="vn-next">
            {nextPet?.image && (
              <img src={nextPet.image} alt={nextPet.name} />
            )}

            <div>
              <p>Next visit</p>

              {next ? (
                <>
                  <h2>
                    {nextPet?.name || "Pet"}, {formatDay(next.appointmentDate)}
                  </h2>
                  <p>
                    {next.appointmentTime} with{" "}
                    {findById(vets, next.vetId)?.name || "your veterinarian"}
                  </p>
                  <Link to="/user/appointments" className="vn-btn vn-btn-mint">
                    View appointment
                  </Link>
                </>
              ) : (
                <>
                  <h2>No visits booked</h2>
                  <Link
                    to="/user/appointments/book"
                    className="vn-btn vn-btn-mint"
                  >
                    Schedule a visit
                  </Link>
                </>
              )}
            </div>
          </section>

          <section className="vn-card vn-stats">
            {stats.map(([label, value]) => (
              <div key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}

            <Link to="/user/appointments/book" className="vn-btn vn-btn-green">
              Book an appointment
            </Link>
          </section>
        </div>

        <section className="vn-card">
          <header className="vn-card-header">
            <h2>Your pets</h2>
            <Link to="/user/pets">View all <FaArrowRight /></Link>
          </header>

          <div className="vn-pets">
            {pets.slice(0, 3).map((pet) => (
              <Link to={`/user/pets/${pet.id}`} className="vn-pet" key={pet.id}>
                <div className="vn-pet-banner">
                  <FaPaw />
                  <FaPaw />
                </div>
                <img src={pet.image} alt={pet.name} />
                <div className="vn-pet-body">
                  <strong>{pet.name}</strong>
                  <span>{pet.breed || pet.species}</span>
                  <em>View profile</em>
                </div>
              </Link>
            ))}

            {pets.length < 3 && (
              <Link to="/user/pets" className="vn-pet vn-pet-add">
                <strong>Add a pet</strong>
              </Link>
            )}
          </div>
        </section>
        <section className="vn-card">
          <header className="vn-card-header">
            <h2>Upcoming visits</h2>
            <Link to="/user/appointments">View all <FaArrowRight /></Link>
          </header>

          {upcoming.length === 0 && <p>No upcoming visits.</p>}

          {upcoming.slice(0, 3).map((item) => (
            <div className="vn-visit" key={item.id}>
              <strong>{formatDay(item.appointmentDate)}</strong>
              <div>
                <b>{findById(pets, item.petId)?.name || "Pet"}</b>
                <span>
                  {item.appointmentTime} with{" "}
                  {findById(vets, item.vetId)?.name || "your veterinarian"}
                </span>
              </div>
            </div>
          ))}
        </section>

        <nav className="vn-shortcuts" aria-label="Shortcuts">
          {shortcuts.map(([title, text, path]) => (
            <Link to={path} className="vn-card vn-shortcut" key={path}>
              <strong>{title}</strong>
              <span>{text}</span>
            </Link>
          ))}
        </nav>

        <footer className="vn-footer">
          © 2026 VetConnect. Caring for pets, together.
        </footer>
      </main>
    </div>
  );
}

export default Dashboard;
