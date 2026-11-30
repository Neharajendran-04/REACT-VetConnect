import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FaPaw, FaUserMd, FaCalendarAlt, FaCalendarCheck, FaClock, FaMapMarkerAlt, FaStethoscope, FaChevronDown } from "react-icons/fa";
import "./BookAppointments.css";
import Swal from "sweetalert2";
import DashboardSidebar from "../../../Components/DashboardSidebar";
import { getAppointmentApi, getPetsApi, getVetsApi, saveAppointmentApi } from "../../../services/apiServices";


function BookAppointments() {
  const { vetId } = useParams();
  const [pets, setPets] = useState([])
  const [vets, setVets] = useState([])
  const [appointment, setAppointment] = useState({
    petId: "",
    vetId: "",
    appointmentDate: "",
    appointmentTime: "",
    appointmentType: "",
    reason: "",

  })

  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser") || "null");

  const fetchPetData = async () => {
    try {
      const response = await getPetsApi(loggedInUser.id)
      console.log(response.data);
      setPets(response.data)
    } catch (error) {
      console.error('Failed to load data!')
    }
  }

  const fetchVetData = async () => {
    try {
      const response = await getVetsApi();
      console.log(response.data);
      setVets(response.data);

      if (vetId) {
        setAppointment((prev) => ({
          ...prev,
          vetId
        }));
      }
    } catch (error) {
      console.error("Failed to load data!");
    }
  };

  const saveAppointmentDetails = async (e) => {

    e.preventDefault();
    if (
      !appointment.petId ||
      !appointment.vetId ||
      !appointment.appointmentDate ||
      !appointment.appointmentTime ||
      !appointment.appointmentType
    ) {
      Swal.fire({
        icon: "warning",
        title: "Missing Details",
        text: "Please fill in all required appointment details.",
        confirmButtonColor: "#087f70"
      });
      return;
    }

    try {
      const appointmentData = {
        userId: loggedInUser.id,
        petId: appointment.petId,
        vetId: appointment.vetId,
        appointmentDate: appointment.appointmentDate,
        appointmentTime: appointment.appointmentTime,
        appointmentType: appointment.appointmentType,
        reason: appointment.reason,
        status: "Pending"
      }

      const existingAppointment = await getAppointmentApi()
      const existingAppointmentData = existingAppointment.data
      const duplicateBooking = existingAppointmentData.some((item) => {
        return (
          item.appointmentDate === appointment.appointmentDate &&
          item.appointmentTime === appointment.appointmentTime &&
          (item.status === "Pending" || item.status === "Confirmed")  &&
          (
            String(item.petId) === String(appointment.petId) ||
            String(item.vetId) === String(appointment.vetId)
          )
        );
      });
      if (duplicateBooking) {
        Swal.fire({
          icon: "warning",
          title: "Time Slot Unavailable",
          text: "This pet or veterinarian is already booked at this time.",
          confirmButtonColor: "#087f70"
        });
        return;
      }
      const response = await saveAppointmentApi(appointmentData)
      if (response.status === 201) {
      Swal.fire({
    icon: "success",
    title: "Appointment Booked!",
    text: "Your appointment has been booked successfully.",
    confirmButtonColor: "#087f70"
  });
      }
    } catch (error) {
      console.error("Failed to book appointment:", error);
      Swal.fire({
        icon: "error",
        title: "Booking Failed",
        text: "Failed to book your appointment. Please try again.",
        confirmButtonColor: "#dc3545"
      });
    }
  }

  useEffect(() => {
    if (loggedInUser) {
      fetchPetData()
      fetchVetData()
    }
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target;

    setAppointment({
      ...appointment,
      [name]: value
    });
  };

  const today = new Date().toISOString().split("T")[0];

  const selectedPet = pets.find(
    pet => String(pet.id) === String(appointment.petId)
  );

  const selectedVet = vets.find(
    (vet) => String(vet.id) === String(appointment.vetId)
  );
  return (
    <div className="vc-book-page">
      <DashboardSidebar />

      <main className="vc-book-main">
        <header className="vc-book-header">
          <div>
            <p className="vc-book-eyebrow">PET CARE MANAGEMENT</p>
            <h1>Book an Appointment</h1>
            <p className="vc-book-subtitle">
              Schedule a visit with a trusted veterinarian for your pet.
            </p>
          </div>

          <div className="vc-book-header-right">
          
            <div className="vc-book-user">
              <div className="vc-book-avatar">
                {loggedInUser?.fullname?.charAt(0).toUpperCase() || "P"}
              </div>

              <div>
                <strong>{loggedInUser?.fullname || "Pet Parent"}</strong>
                <span>Pet Owner</span>
              </div>
            </div>
          </div>
        </header>

        <div className="vc-book-layout">
          <section className="vc-book-form-card">
            <div className="vc-book-form-heading">
              <div className="vc-book-heading-icon">
                <FaCalendarCheck />
              </div>
              <div>
                <h2>Appointment Details</h2>
                <p>Fill in the details below to schedule your visit.</p>
              </div>
            </div>

            <form className="vc-book-form" onSubmit={saveAppointmentDetails}>
              <div className="vc-book-form-section">
                <h3>Pet & Veterinarian</h3>

                <div className="vc-book-form-grid">
                  <div className="vc-book-field">
                    <label htmlFor="pet">Select Your Pet</label>
                    <div className="vc-book-input-wrapper">
                      <FaPaw />
                      <select id="pet" value={appointment.petId} onChange={handleChange} name="petId">
                        <option value="" disabled>
                          Choose a pet
                        </option>
                        {pets.map((pet) => (
                          <option key={pet.id} value={pet.id}>
                            {pet.name} — {pet.species}
                          </option>
                        ))}
                      </select>
                      <FaChevronDown className="vc-book-select-icon" />
                    </div>
                  </div>

                  <div className="vc-book-field">
                    <label htmlFor="vet">Select Veterinarian</label>
                    <div className="vc-book-input-wrapper">
                      <FaUserMd />
                      <select id="vet" value={appointment.vetId} onChange={handleChange} name="vetId">
                        <option value="" disabled >
                          Choose a veterinarian
                        </option>
                        {vets.map((vet) => (
                          <option key={vet.id} value={vet.id} >
                            {vet.name}
                          </option>
                        ))}
                      </select>
                      <FaChevronDown className="vc-book-select-icon" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="vc-book-form-section">
                <h3>Schedule Your Visit</h3>

                <div className="vc-book-form-grid">
                  <div className="vc-book-field">
                    <label htmlFor="date">Appointment Date</label>
                    <div className="vc-book-input-wrapper">
                      <FaCalendarAlt />
                      <input type="date"
                        id="date"
                        value={appointment.appointmentDate}
                        onChange={handleChange}
                        name="appointmentDate"
                        min={today} />
                    </div>
                  </div>

                  <div className="vc-book-field">
                    <label htmlFor="time">Preferred Time</label>
                    <div className="vc-book-input-wrapper">
                      <FaClock />
                      <select id="time" value={appointment.appointmentTime} onChange={handleChange} name="appointmentTime">
                        <option value="" disabled>
                          Select time
                        </option>
                        <option>09:00 AM</option>
                        <option>10:00 AM</option>
                        <option>10:30 AM</option>
                        <option>11:00 AM</option>
                        <option>02:00 PM</option>
                        <option>03:00 PM</option>
                        <option>04:00 PM</option>
                      </select>
                      <FaChevronDown className="vc-book-select-icon" />
                    </div>
                  </div>
                </div>

                <div className="vc-book-field">
                  <label>Appointment Type</label>

                  <div className="vc-book-type-options">
                    <label className="vc-book-type-option">
                      <input
                        type="radio"
                        name="appointmentType"
                        value="In-Clinic Visit"
                        checked={appointment.appointmentType === "In-Clinic Visit"}
                        onChange={handleChange}

                      />
                      <span className="vc-book-type-content">
                        <FaStethoscope />
                        <span>
                          <strong>In-Clinic Visit</strong>
                          <small>Visit the veterinary clinic</small>
                        </span>
                      </span>
                    </label>

                    <label className="vc-book-type-option">
                      <input type="radio" name="appointmentType" onChange={handleChange}
                        value="Home Visit"
                        checked={appointment.appointmentType === "Home Visit"} />
                      <span className="vc-book-type-content">
                        <FaMapMarkerAlt />
                        <span>
                          <strong>Home Visit</strong>
                          <small>Veterinarian visits your home</small>
                        </span>
                      </span>
                    </label>
                  </div>
                </div>
              </div>

              <div className="vc-book-form-section">
                <h3>Reason for Visit</h3>

                <div className="vc-book-field">
                  <label htmlFor="reason">Describe your pet's concern</label>
                  <textarea
                    id="reason"
                    rows="4"
                    placeholder="Tell us about your pet's symptoms, concerns, or reason for the visit..."
                    value={appointment.reason}
                    onChange={handleChange}
                    name="reason"
                  />
                </div>
              </div>

              <div className="vc-book-form-actions">
                <Link
                  to="/user/appointments"
                  className="vc-book-cancel-btn"
                >
                  Cancel
                </Link>

                <button type="submit" className="vc-book-submit-btn">
                  Confirm Appointment
                  <FaCalendarCheck />
                </button>
              </div>
            </form>
          </section>

          <aside className="vc-book-summary">
            <div className="vc-book-summary-banner">
              <div className="vc-book-summary-banner-icon">
                <FaPaw />
              </div>
              <h2>Your Pet's Health Matters</h2>
              <p>
                Regular veterinary visits help keep your furry friend healthy
                and happy.
              </p>
            </div>

            <div className="vc-book-summary-card">
              <h3>Booking Summary</h3>

              <div className="vc-book-summary-item">
                <span>Selected Pet</span>
                <strong>{selectedPet?.name || "Not selected"}</strong>
              </div>

              <div className="vc-book-summary-item">
                <span>Veterinarian</span>
                <strong>{selectedVet?.name || "Not selected"}</strong>
              </div>

              <div className="vc-book-summary-item">
                <span>Date</span>
                <strong>{appointment.appointmentDate || "Not selected"}</strong>
              </div>

              <div className="vc-book-summary-item">
                <span>Time</span>
                <strong>{appointment.appointmentTime || "Not selected"}</strong>
              </div>

              <div className="vc-book-summary-item">
                <span>Visit Type</span>
                <strong>{appointment.appointmentType || "Not selected"}</strong>
              </div>

              <div className="vc-book-summary-note">
                <FaClock />
                <p>
                  Your appointment will be confirmed after the clinic reviews
                  your booking request.
                </p>
              </div>
            </div>

          </aside>
        </div>
      </main>
    </div>
  );
}

export default BookAppointments;