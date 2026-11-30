import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaPaw, FaPlus, FaArrowLeft } from "react-icons/fa";
import "./AddPet.css";
import DashboardSidebar from "../../../Components/DashboardSidebar";
import { savePetApi } from "../../../services/apiServices";

function AddPet() {
  const navigate = useNavigate();

  const [petDetails, setPetDetails] = useState({
    name: "",
    species: "",
    breed: "",
    gender: "",
    dob: "",
    color: "",
    weight: "",
    microchipId: "",
    image: "",
    notes: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setPetDetails({
      ...petDetails,
      [name]: value
    });
  };

  const loggedInUser = JSON.parse(
    localStorage.getItem("loggedInUser") || "null"
  );

  const handleSave = async (e) => {
    e.preventDefault();

    const newPetDetails = {
      ...petDetails,
      userId: loggedInUser.id
    };

    try {
      const response = await savePetApi(newPetDetails);

      if (response.status === 201) {
        alert("Pet added successfully!");
        navigate("/user/pets");
      }
    } catch (error) {
      alert("failed to add pet details");
    }
  };

  return (
    <div className="vc-add-pet-layout">
      <DashboardSidebar />

      <main className="vc-add-pet-main">

        <header className="vc-add-pet-header">
          <div>
            <p className="vc-add-pet-greeting">
              PET PARENT PORTAL
            </p>

            <h1>Add a New Pet</h1>

            <p className="vc-add-pet-subtitle">
              Create a profile for your furry family member.
            </p>
          </div>

          <div className="vc-add-pet-user">
            <div className="vc-add-pet-user-avatar">
              {loggedInUser?.fullname?.charAt(0)?.toUpperCase() || "P"}
            </div>

            <div>
              <strong>{loggedInUser?.fullname || "Pet Parent"}</strong>
              <small>Pet Owner</small>
            </div>
          </div>
        </header>

        <section className="vc-add-pet-banner">
          <div className="vc-add-pet-banner-content">
            <span className="vc-add-pet-banner-label">
              NEW PET PROFILE
            </span>

            <h2>
              Tell us about your best friend.
            </h2>

            <p>
              Add a few details about your pet so we can keep
              their veterinary information organized and provide
              personalized care.
            </p>
          </div>

          <div className="vc-add-pet-banner-icon">
            <FaPaw />
          </div>
        </section>

        <section className="vc-add-pet-card">

          <div className="vc-add-pet-card-header">
            <div>
              <span className="vc-add-pet-section-label">
                PET INFORMATION
              </span>

              <h2>Pet Profile Details</h2>

              <p>
                Fill in the information below to create your pet's profile.
              </p>
            </div>

            <div className="vc-add-pet-required">
              <span>*</span>
              Required
            </div>
          </div>

          <form onSubmit={handleSave}>

            <div className="vc-add-pet-form-grid">

              <div className="vc-form-group">
                <label htmlFor="name">
                  Pet Name <span>*</span>
                </label>

                <div className="vc-input-wrapper">
                  <FaPaw />

                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="e.g. Max"
                    onChange={handleChange}
                    value={petDetails.name}
                    required
                  />
                </div>
              </div>

              <div className="vc-form-group vc-species-field">
                <label htmlFor="species">
                  Species <span>*</span>
                </label>

                <div className="vc-input-wrapper">
                  <select
                    id="species"
                    name="species"
                    onChange={handleChange}
                    value={petDetails.species}
                    required
                  >
                    <option value="">Select species</option>
                    <option value="Dog">Dog</option>
                    <option value="Cat">Cat</option>
                    <option value="Bird">Bird</option>
                    <option value="Rabbit">Rabbit</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="vc-form-group">
                <label htmlFor="breed">
                  Breed
                </label>

                <div className="vc-input-wrapper">
                  <input
                    type="text"
                    id="breed"
                    name="breed"
                    placeholder="e.g. Golden Retriever"
                    value={petDetails.breed}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="vc-form-group">
                <label htmlFor="gender">
                  Gender <span>*</span>
                </label>

                <div className="vc-input-wrapper">
                  <select
                    id="gender"
                    name="gender"
                    value={petDetails.gender}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
              </div>

              <div className="vc-form-group">
                <label htmlFor="dateOfBirth">
                  Date of Birth <span>*</span>
                </label>

                <div className="vc-input-wrapper">
                  <input
                    type="date"
                    id="dateOfBirth"
                    name="dob"
                    value={petDetails.dob}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="vc-form-group">
                <label htmlFor="color">
                  Color
                </label>

                <div className="vc-input-wrapper">
                  <input
                    type="text"
                    id="color"
                    name="color"
                    placeholder="e.g. Golden, Black, White"
                    onChange={handleChange}
                    value={petDetails.color}
                  />
                </div>
              </div>

              <div className="vc-form-group">
                <label htmlFor="weight">
                  Weight
                </label>

                <div className="vc-input-wrapper vc-input-unit">
                  <input
                    type="number"
                    id="weight"
                    name="weight"
                    placeholder="Enter weight"
                    min="0"
                    step="0.1"
                    onChange={handleChange}
                    value={petDetails.weight}
                  />

                  <span>kg</span>
                </div>
              </div>

              <div className="vc-form-group">
                <label htmlFor="microchipId">
                  Microchip ID
                </label>

                <div className="vc-input-wrapper">
                  <input
                    type="text"
                    id="microchipId"
                    name="microchipId"
                    placeholder="Enter microchip ID"
                    onChange={handleChange}
                    value={petDetails.microchipId}
                  />
                </div>
              </div>

              <div className="vc-form-group vc-form-full">
                <label htmlFor="image">
                  Pet Image URL
                </label>

                <div className="vc-input-wrapper">
                  <input
                    type="url"
                    id="image"
                    name="image"
                    placeholder="https://example.com/pet-image.jpg"
                    onChange={handleChange}
                    value={petDetails.image}
                  />
                </div>

                <small>
                  Optional — add an image URL to display your pet's photo.
                </small>
              </div>

              <div className="vc-form-group vc-form-full">
                <label htmlFor="notes">
                  Additional Notes
                </label>

                <textarea
                  id="notes"
                  name="notes"
                  placeholder="Add allergies, special care needs, medical information, or anything else your veterinarian should know..."
                  rows="5"
                  onChange={handleChange}
                  value={petDetails.notes}
                />
              </div>

            </div>

            <div className="vc-add-pet-form-actions">

              <Link
                to="/user/pets"
                className="vc-add-pet-cancel"
              >
                <FaArrowLeft />
                Cancel
              </Link>

              <button
                type="submit"
                className="vc-add-pet-submit"
              >
                <FaPlus />
                Add Pet
              </button>

            </div>

          </form>
        </section>

        <div className="vc-add-pet-tip">
          <span>💚</span>

          <div>
            <strong>Keep your pet's profile updated</strong>

            <p>
              Accurate information helps your veterinarian provide
              safer and more personalized care.
            </p>
          </div>
        </div>

      </main>
    </div>
  );
}

export default AddPet;