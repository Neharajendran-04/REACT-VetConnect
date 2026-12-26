import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  FaPaw, FaArrowLeft, FaArrowRight, FaEdit, FaCalendarCheck, FaNotesMedical,
  FaBirthdayCake, FaVenusMars, FaWeight, FaPalette, FaMicrochip, FaDna, FaTimes
} from "react-icons/fa";

import "./PetDetails.css";
import DashboardSidebar from "../../../Components/DashboardSidebar";
import { getPetApi, editPetApi } from "../../../services/apiServices";

// [name, label, extra input props]
const FIELDS = [
  ["name", "Name", { required: true }],
  ["species", "Species", { required: true }],
  ["breed", "Breed", { required: true }],
  ["gender", "Gender", { required: true }],
  ["dob", "Date of birth", { type: "date", required: true }],
  ["color", "Color"],
  ["weight", "Weight"],
  ["microchipId", "Microchip ID"],
  ["image", "Image URL"],
  ["notes", "Notes"]
];

const getAge = (dob) => {
  if (!dob) return "N/A";

  const birth = new Date(dob);
  const now = new Date();
  let months =
    (now.getFullYear() - birth.getFullYear()) * 12 +
    (now.getMonth() - birth.getMonth());
  if (now.getDate() < birth.getDate()) months -= 1;

  if (months < 12) return `${Math.max(months, 0)} months`;

  const years = Math.floor(months / 12);
  return `${years} ${years === 1 ? "year" : "years"}`;
};

const formatDate = (dob) =>
  dob
    ? new Date(dob).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
    : "N/A";

function PetDetails() {
  const { petId } = useParams();
  const [pet, setPet] = useState(null);
  const [editData, setEditData] = useState(null); // null means the modal is closed
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setPet(null);
    setError("");

    getPetApi(petId)
      .then((response) => setPet(response.data))
      .catch((err) => {
        console.error("Failed to fetch pet:", err);
        setError("Could not load this pet.");
      });
  }, [petId]);

  const openEdit = () => {
    setError("");
    setEditData(
      Object.fromEntries(FIELDS.map(([name]) => [name, pet[name] || ""]))
    );
  };

  const handleChange = (e) =>
    setEditData({ ...editData, [e.target.name]: e.target.value });

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const response = await editPetApi(petId, editData);
      setPet(response.data);
      setEditData(null);
    } catch (err) {
      console.error("Failed to update pet:", err);
      setError("Failed to update pet details. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const facts = pet
    ? [
        ["Age", getAge(pet.dob), <FaBirthdayCake />],
        ["Date of birth", formatDate(pet.dob), <FaCalendarCheck />],
        ["Gender", pet.gender, <FaVenusMars />],
        ["Weight", pet.weight, <FaWeight />],
        ["Breed", pet.breed, <FaDna />],
        ["Species", pet.species, <FaPaw />],
        ["Color", pet.color, <FaPalette />],
        ["Microchip ID", pet.microchipId, <FaMicrochip />]
      ]
    : [];

  return (
    <div className="vc-detail-layout">
      <DashboardSidebar />

      <main className="vc-detail-main">
        <Link to="/user/pets" className="vc-detail-back">
          <FaArrowLeft /> Back to My Pets
        </Link>

        {!pet && <p>{error || "Loading pet details..."}</p>}

        {pet && (
          <>
            <section className="vc-detail-hero">
              <div className="vc-detail-photo">
                <FaPaw />
                <img
                  key={pet.image}
                  src={pet.image}
                  alt={pet.name}
                  onError={(e) => { e.currentTarget.style.display = "none"; }}
                />
              </div>

              <div className="vc-detail-title">
                <h1>{pet.name}</h1>
                <p>{[pet.breed, pet.species].filter(Boolean).join(" · ")}</p>
              </div>

              <div className="vc-detail-buttons">
                <Link to="/user/appointments/book" className="vc-detail-book">
                  <FaCalendarCheck /> Book appointment
                </Link>
                <button type="button" onClick={openEdit}>
                  <FaEdit /> Edit pet
                </button>
              </div>

              <FaPaw className="vc-detail-hero-paw" />
            </section>

            <section className="vc-detail-facts">
              {facts.map(([label, value, icon]) => (
                <div key={label}>
                  <i>{icon}</i>
                  <span>{label}</span>
                  <strong>{value || "Not set"}</strong>
                </div>
              ))}
            </section>

            <div className="vc-detail-columns">
              <section className="vc-detail-notes">
                <h2><FaNotesMedical /> Pet notes</h2>
                <p>{pet.notes || "No notes added yet."}</p>
              </section>

              <section className="vc-detail-care">
                <h2>Need care for {pet.name}?</h2>
                <p>Find a trusted veterinarian and schedule a visit.</p>
                <Link to="/user/find-vet">Find a vet <FaArrowRight /></Link>
              </section>
            </div>
          </>
        )}
      </main>

      {editData && (
        <div className="vc-edit-overlay">
          <form className="vc-edit-modal" onSubmit={handleSave}>
            <div className="vc-edit-heading">
              <h2>Edit {pet.name}</h2>
              <button type="button" aria-label="Close" onClick={() => setEditData(null)}>
                <FaTimes />
              </button>
            </div>

            <div className="vc-edit-grid">
              {FIELDS.map(([name, label, props]) => (
                <label key={name} className={name === "notes" ? "wide" : ""}>
                  {label}
                  {name === "gender" ? (
                    <select name={name} value={editData[name]} onChange={handleChange} required>
                      <option value="">Select gender</option>
                      <option>Male</option>
                      <option>Female</option>
                    </select>
                  ) : name === "notes" ? (
                    <textarea name={name} rows="4" value={editData[name]} onChange={handleChange} />
                  ) : (
                    <input name={name} value={editData[name]} onChange={handleChange} {...props} />
                  )}
                </label>
              ))}
            </div>

            {error && <p className="vc-edit-error">{error}</p>}

            <div className="vc-edit-actions">
              <button type="button" disabled={saving} onClick={() => setEditData(null)}>
                Cancel
              </button>
              <button type="submit" className="save" disabled={saving}>
                {saving ? "Saving..." : "Save changes"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default PetDetails;
