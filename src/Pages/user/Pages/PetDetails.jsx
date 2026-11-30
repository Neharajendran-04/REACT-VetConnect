import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  FaPaw,
  FaBell,
  FaArrowLeft,
  FaEdit,
  FaCalendarCheck,
  FaNotesMedical
} from "react-icons/fa";
import "./PetDetails.css";
import DashboardSidebar from "../../../Components/DashboardSidebar";
import {
  getPetApi,
  editPetApi
} from "../../../services/apiServices";

function PetDetails() {
  const { petId } = useParams();

  const [pet, setPet] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({});
  const [saving, setSaving] = useState(false);
  const [editError, setEditError] = useState("");

  const loggedInUser = JSON.parse(
    localStorage.getItem("loggedInUser") || "null"
  );

  useEffect(() => {
    fetchPet();
  }, [petId]);

  const fetchPet = async () => {
    try {
      const response = await getPetApi(petId);
      setPet(response.data);
    } catch (error) {
      console.error("Failed to fetch pet:", error);
    }
  };

  const calculateAge = (dob) => {
    if (!dob) return "N/A";

    const birthDate = new Date(dob);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    const monthDifference =
      today.getMonth() - birthDate.getMonth();

    if (
      monthDifference < 0 ||
      (monthDifference === 0 &&
        today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    return `${age} years`;
  };

  const formatDate = (dob) => {
    if (!dob) return "N/A";

    return new Date(dob).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  };

  const handleEdit = () => {
    setEditData({
      name: pet.name || "",
      species: pet.species || "",
      breed: pet.breed || "",
      gender: pet.gender || "",
      dob: pet.dob || "",
      color: pet.color || "",
      weight: pet.weight || "",
      microchipId: pet.microchipId || "",
      image: pet.image || "",
      notes: pet.notes || ""
    });

    setEditError("");
    setIsEditing(true);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;

    setEditData((previousData) => ({
      ...previousData,
      [name]: value
    }));
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setEditError("");

      const response = await editPetApi(petId, editData);

      setPet(response.data);
      setIsEditing(false);
    } catch (error) {
      console.error("Failed to update pet:", error);
      setEditError("Failed to update pet details. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditError("");
  };

  if (!pet) {
    return <p>Loading pet details...</p>;
  }

  return (
    <div className="vc-detail-layout">
      <DashboardSidebar />

      <main className="vc-detail-main">
        <header className="vc-detail-header">
          <div>
            <span>Pet Parent Portal</span>

            <h1>Pet Details</h1>

            <p>
              View your pet's profile and health information.
            </p>
          </div>

          <div className="vc-detail-header-user">
            

            <div className="vc-detail-avatar">
              {loggedInUser?.fullname?.charAt(0).toUpperCase() || "P"}
            </div>

            <strong>
              {loggedInUser?.fullname || "Pet Parent"}
            </strong>
          </div>
        </header>

        <Link
          to="/user/pets"
          className="vc-detail-back"
        >
          <FaArrowLeft />
          Back to My Pets
        </Link>

        <section className="vc-detail-profile">
          <div className="vc-detail-image">
            <img
              src={pet.image}
              alt={pet.name}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />

            <FaPaw className="vc-detail-image-fallback" />
          </div>

          <div className="vc-detail-profile-info">
            <span className="vc-detail-health-badge">
              ● Registered Pet
            </span>

            <h2>
              {pet.name}
            </h2>

            <p>
              {pet.breed} · {pet.species}
            </p>

            <div className="vc-detail-tags">
              <span>
                {calculateAge(pet.dob)}
              </span>

              <span>
                {pet.gender}
              </span>

              <span>
                {pet.weight}
              </span>
            </div>
          </div>

          <div className="vc-detail-profile-buttons">
            <button
              type="button"
              onClick={handleEdit}
            >
              <FaEdit />
              Edit Pet
            </button>

            <Link to="/user/appointments/book">
              <FaCalendarCheck />
              Book Appointment
            </Link>
          </div>
        </section>

        <div className="vc-detail-columns">
          <section className="vc-detail-panel">
            <h3>
              Basic Information
            </h3>

            <p className="vc-detail-panel-subtitle">
              Pet profile details
            </p>

            <div className="vc-detail-info-grid">
              <div>
                <span>Name</span>
                <strong>{pet.name}</strong>
              </div>

              <div>
                <span>Species</span>
                <strong>{pet.species}</strong>
              </div>

              <div>
                <span>Breed</span>
                <strong>{pet.breed}</strong>
              </div>

              <div>
                <span>Gender</span>
                <strong>{pet.gender}</strong>
              </div>

              <div>
                <span>Date of Birth</span>
                <strong>{formatDate(pet.dob)}</strong>
              </div>

              <div>
                <span>Age</span>
                <strong>{calculateAge(pet.dob)}</strong>
              </div>

              <div>
                <span>Color</span>
                <strong>{pet.color}</strong>
              </div>

              <div>
                <span>Microchip ID</span>
                <strong>{pet.microchipId}</strong>
              </div>

              <div>
                <span>Weight</span>
                <strong>{pet.weight}</strong>
              </div>
            </div>
          </section>

          <section className="vc-detail-panel">
            <h3>
              Pet Notes
            </h3>

            <p className="vc-detail-panel-subtitle">
              Important information about your pet
            </p>

            <div className="vc-detail-visit">
              <FaNotesMedical />

              <div>
                <span>Notes</span>

                <strong>
                  {pet.notes || "No notes available"}
                </strong>
              </div>
            </div>
          </section>
        </div>

        <section className="vc-detail-care-banner">
          <div>
            <h3>
              Need veterinary care for {pet.name}?
            </h3>

            <p>
              Find a trusted veterinarian and schedule a visit.
            </p>
          </div>

          <Link to="/user/find-vet">
            Find a Vet →
          </Link>
        </section>

        {isEditing && (
          <div className="vc-edit-overlay">
            <div className="vc-edit-modal">
              <h2>
                Edit Pet
              </h2>

              <p className="vc-edit-subtitle">
                Update {pet.name}'s information.
              </p>

              <form onSubmit={handleSaveEdit}>
                <div className="vc-edit-field">
                  <label>Name</label>

                  <input
                    type="text"
                    name="name"
                    value={editData.name}
                    onChange={handleEditChange}
                    required
                  />
                </div>

                <div className="vc-edit-field">
                  <label>Species</label>

                  <input
                    type="text"
                    name="species"
                    value={editData.species}
                    onChange={handleEditChange}
                    required
                  />
                </div>

                <div className="vc-edit-field">
                  <label>Breed</label>

                  <input
                    type="text"
                    name="breed"
                    value={editData.breed}
                    onChange={handleEditChange}
                    required
                  />
                </div>

                <div className="vc-edit-field">
                  <label>Gender</label>

                  <select
                    name="gender"
                    value={editData.gender}
                    onChange={handleEditChange}
                    required
                  >
                    <option value="">
                      Select Gender
                    </option>

                    <option value="Male">
                      Male
                    </option>

                    <option value="Female">
                      Female
                    </option>
                  </select>
                </div>

                <div className="vc-edit-field">
                  <label>Date of Birth</label>

                  <input
                    type="date"
                    name="dob"
                    value={editData.dob}
                    onChange={handleEditChange}
                    required
                  />
                </div>

                <div className="vc-edit-field">
                  <label>Color</label>

                  <input
                    type="text"
                    name="color"
                    value={editData.color}
                    onChange={handleEditChange}
                  />
                </div>

                <div className="vc-edit-field">
                  <label>Weight</label>

                  <input
                    type="text"
                    name="weight"
                    value={editData.weight}
                    onChange={handleEditChange}
                  />
                </div>

                <div className="vc-edit-field">
                  <label>Microchip ID</label>

                  <input
                    type="text"
                    name="microchipId"
                    value={editData.microchipId}
                    onChange={handleEditChange}
                  />
                </div>

                <div className="vc-edit-field">
                  <label>Image URL</label>

                  <input
                    type="text"
                    name="image"
                    value={editData.image}
                    onChange={handleEditChange}
                  />
                </div>

                <div className="vc-edit-field">
                  <label>Notes</label>

                  <textarea
                    name="notes"
                    value={editData.notes}
                    onChange={handleEditChange}
                    rows="4"
                  />
                </div>

                {editError && (
                  <p className="vc-edit-error">
                    {editError}
                  </p>
                )}

                <div className="vc-edit-actions">
                  <button
                    type="button"
                    className="vc-edit-cancel"
                    onClick={handleCancelEdit}
                    disabled={saving}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="vc-edit-save"
                    disabled={saving}
                  >
                    {saving ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default PetDetails;
