
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FaMapMarkerAlt, FaStethoscope } from "react-icons/fa";
import Swal from "sweetalert2";

import "./BookAppointments.css";
import DashboardSidebar from "../../../Components/DashboardSidebar";
import {
  getAppointmentApi,
  getPetsApi,
  getVetsApi,
  saveAppointmentApi,
} from "../../../services/apiServices";

const TIMES = [
  "09:00 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
];

const VISIT_TYPES = [
  ["In-Clinic Visit", "Visit the veterinary clinic", <FaStethoscope />],
  ["Home Visit", "Veterinarian visits your home", <FaMapMarkerAlt />],
];

const warn = (title, text) =>
  Swal.fire({
    icon: "warning",
    title,
    text,
    confirmButtonColor: "#087f70",
  });

const formatDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

// Convert old availability values into the new status
const getAvailability = (availability) => {
  if (
    availability === "Available Today" ||
    availability === "Available Tomorrow"
  ) {
    return "Available";
  }

  return availability;
};

function BookAppointments() {
  const { vetId } = useParams();
  const navigate = useNavigate();

  const [pets, setPets] = useState([]);
  const [vets, setVets] = useState([]);
  const [saving, setSaving] = useState(false);

  const [appointment, setAppointment] = useState({
    petId: "",
    vetId: vetId || "",
    appointmentDate: "",
    appointmentTime: "",
    appointmentType: "",
    reason: "",
  });

  const loggedInUser = JSON.parse(
    localStorage.getItem("loggedInUser") || "null"
  );

  const today = formatDate(new Date());

  const maxDateObject = new Date();
  maxDateObject.setDate(maxDateObject.getDate() + 30);

  const maxDate = formatDate(maxDateObject);

  useEffect(() => {
    if (!loggedInUser) return;

    getPetsApi(loggedInUser.id)
      .then((response) => setPets(response.data))
      .catch((error) => console.error("Failed to load pets:", error));

    getVetsApi()
      .then((response) => setVets(response.data))
      .catch((error) => console.error("Failed to load vets:", error));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setAppointment((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const saveAppointmentDetails = async (e) => {
    e.preventDefault();

    const {
      petId,
      vetId,
      appointmentDate,
      appointmentTime,
      appointmentType,
    } = appointment;

    if (!loggedInUser) {
      warn("Login Required", "Please log in to book an appointment.");
      navigate("/login");
      return;
    }

    if (
      !petId ||
      !vetId ||
      !appointmentDate ||
      !appointmentTime ||
      !appointmentType
    ) {
      warn(
        "Missing Details",
        "Please fill in all required appointment details."
      );
      return;
    }

    if (appointmentDate < today || appointmentDate > maxDate) {
      warn(
        "Invalid Appointment Date",
        "Please select a date between today and the next 30 days."
      );
      return;
    }

    setSaving(true);

    try {
      const [vetResponse, existing] = await Promise.all([
        getVetsApi(),
        getAppointmentApi(),
      ]);

      const selectedVet = vetResponse.data.find(
        (vet) => String(vet.id) === String(vetId)
      );

      if (!selectedVet) {
        warn(
          "Veterinarian Not Found",
          "This veterinarian is no longer available."
        );
        return;
      }

      const availability = getAvailability(selectedVet.availability);

      if (availability !== "Available") {
        warn(
          "Booking Unavailable",
          availability === "Fully Booked"
            ? "This veterinarian is fully booked. Please choose another veterinarian."
            : "This veterinarian is currently unavailable. Please choose another veterinarian."
        );
        return;
      }

      const duplicate = existing.data.some(
        (item) =>
          item.appointmentDate === appointmentDate &&
          item.appointmentTime === appointmentTime &&
          (item.status === "Pending" || item.status === "Confirmed") &&
          (String(item.petId) === String(petId) ||
            String(item.vetId) === String(vetId))
      );

      if (duplicate) {
        warn(
          "Time Slot Unavailable",
          "This pet or veterinarian is already booked at this time. Please choose another slot."
        );
        return;
      }

      const response = await saveAppointmentApi({
        ...appointment,
        userId: loggedInUser.id,
        status: "Pending",
      });

      if (response.status === 201) {
        await Swal.fire({
          icon: "success",
          title: "Appointment Booked!",
          text: "Your appointment request has been submitted successfully.",
          confirmButtonColor: "#087f70",
        });

        navigate("/user/appointments");
      }
    } catch (error) {
      console.error("Failed to book appointment:", error);

      Swal.fire({
        icon: "error",
        title: "Booking Failed",
        text: "Failed to book your appointment. Please try again.",
        confirmButtonColor: "#dc3545",
      });
    } finally {
      setSaving(false);
    }
  };

  const findById = (list, id) =>
    list.find((item) => String(item.id) === String(id));

  const summary = [
    ["Pet", findById(pets, appointment.petId)?.name],
    ["Veterinarian", findById(vets, appointment.vetId)?.name],
    ["Date", appointment.appointmentDate],
    ["Time", appointment.appointmentTime],
    ["Visit type", appointment.appointmentType],
  ];

  return (
    <div className="vc-book-page">
      <DashboardSidebar />

      <main className="vc-book-main">
        <h1>Book an appointment</h1>

        <form
          className="vc-book-layout"
          onSubmit={saveAppointmentDetails}
        >
          <div className="vc-book-sections">
            <section className="vc-book-card">
              <h2>Who is visiting?</h2>

              {pets.length === 0 && (
                <Link to="/user/pets">Add a pet first</Link>
              )}

              <div className="vc-book-pets">
                {pets.map((pet) => (
                  <label className="vc-book-pet" key={pet.id}>
                    <input
                      type="radio"
                      name="petId"
                      value={pet.id}
                      checked={
                        String(appointment.petId) === String(pet.id)
                      }
                      onChange={handleChange}
                    />

                    <img src={pet.image} alt="" />
                    <span>{pet.name}</span>
                  </label>
                ))}
              </div>

              <label className="vc-book-field">
                Veterinarian

                <select
                  name="vetId"
                  value={appointment.vetId}
                  onChange={handleChange}
                >
                  <option value="" disabled>
                    Choose a veterinarian
                  </option>

                  {vets.map((vet) => {
                    const availability = getAvailability(vet.availability);

                    return (
                      <option key={vet.id} value={vet.id}>
                        {vet.name}
                        {availability !== "Available"
                          ? ` (${availability})`
                          : ""}
                      </option>
                    );
                  })}
                </select>
              </label>
            </section>

            <section className="vc-book-card">
              <h2>When?</h2>

              <label className="vc-book-field">
                Date

                <input
                  type="date"
                  name="appointmentDate"
                  min={today}
                  max={maxDate}
                  value={appointment.appointmentDate}
                  onChange={handleChange}
                />

                <small>
                  You can book appointments up to 30 days in advance.
                </small>
              </label>

              <div className="vc-book-times">
                {TIMES.map((time) => (
                  <label className="vc-book-time" key={time}>
                    <input
                      type="radio"
                      name="appointmentTime"
                      value={time}
                      checked={appointment.appointmentTime === time}
                      onChange={handleChange}
                    />

                    {time}
                  </label>
                ))}
              </div>
            </section>

            <section className="vc-book-card">
              <h2>Visit type</h2>

              <div className="vc-book-types">
                {VISIT_TYPES.map(([value, text, icon]) => (
                  <label className="vc-book-type" key={value}>
                    <input
                      type="radio"
                      name="appointmentType"
                      value={value}
                      checked={appointment.appointmentType === value}
                      onChange={handleChange}
                    />

                    {icon}

                    <span>
                      <strong>{value}</strong>
                      <small>{text}</small>
                    </span>
                  </label>
                ))}
              </div>
            </section>

            <section className="vc-book-card">
              <label className="vc-book-field">
                Reason for visit

                <textarea
                  name="reason"
                  rows="4"
                  placeholder="Describe your pet's symptoms or concern"
                  value={appointment.reason}
                  onChange={handleChange}
                />
              </label>
            </section>
          </div>

          <aside className="vc-book-summary">
            <h2>Booking summary</h2>

            {summary.map(([label, value]) => (
              <div key={label}>
                <span>{label}</span>
                <strong>{value || "Not selected"}</strong>
              </div>
            ))}

            <p>
              Your appointment is confirmed after the clinic reviews your
              request.
            </p>

            <button type="submit" disabled={saving}>
              {saving ? "Booking..." : "Confirm appointment"}
            </button>

            <Link  to="/user/appointments">Cancel</Link>
          </aside>
        </form>
      </main>
    </div>
  );
}

export default BookAppointments;
