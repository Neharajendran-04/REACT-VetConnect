
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaPaw,
  FaPlus,
  FaArrowLeft,
  FaCheckCircle,
  FaHeart,
  FaDog,
  FaImage,
} from "react-icons/fa";
import Swal from "sweetalert2";

import "./AddPet.css";
import DashboardSidebar from "../../../Components/DashboardSidebar";
import { savePetApi } from "../../../services/apiServices";

const initialPetDetails = {
  name: "",
  species: "",
  breed: "",
  gender: "",
  dob: "",
  color: "",
  weight: "",
  microchipId: "",
  image: "",
  notes: "",
};

function AddPet() {
  const navigate = useNavigate();

  const [petDetails, setPetDetails] = useState(initialPetDetails);
  const [isSaving, setIsSaving] = useState(false);

  const loggedInUser = JSON.parse(
    localStorage.getItem("loggedInUser") || "null"
  );

  const handleChange = (e) => {
    const { name, value } = e.target;

    setPetDetails((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();

    if (!loggedInUser?.id) {
      Swal.fire({
        icon: "error",
        title: "Login Required",
        text: "Please log in to add your pet.",
        confirmButtonColor: "#087f70",
      });
      return;
    }

    if (petDetails.dob > new Date().toISOString().split("T")[0]) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Date",
        text: "Date of birth cannot be in the future.",
        confirmButtonColor: "#087f70",
      });
      return;
    }

    const newPetDetails = {
      ...petDetails,
      weight: petDetails.weight ? Number(petDetails.weight) : "",
      userId: loggedInUser.id,
    };

    setIsSaving(true);

    try {
      const response = await savePetApi(newPetDetails);

      if (response.status >= 200 && response.status < 300) {
        await Swal.fire({
          icon: "success",
          title: "Pet Added Successfully!",
          text: `${petDetails.name} is now part of your VetConnect family.`,
          confirmButtonColor: "#087f70",
        });

        navigate("/user/pets");
      } else {
        throw new Error("Unable to save pet details.");
      }
    } catch (error) {
      console.error("Failed to add pet:", error);

      Swal.fire({
        icon: "error",
        title: "Something Went Wrong",
        text: "Unable to add your pet. Please try again.",
        confirmButtonColor: "#087f70",
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="vc-add-pet-layout">
      <DashboardSidebar />

      <main className="vc-add-pet-main">

        {/* PAGE HEADER */}
        <header className="vc-add-pet-header">
          <div>
            <span className="vc-add-pet-eyebrow">
              <FaPaw />
              PET PARENT PORTAL
            </span>

            <h1>Add a New Pet</h1>

            <p>
              Every little detail helps us take better care
              of your companion.
            </p>
          </div>

          <Link to="/user/pets" className="vc-add-pet-back">
            <FaArrowLeft />
            Back to My Pets
          </Link>
        </header>

        {/* MAIN CONTENT */}
        <div className="vc-add-pet-content">

          {/* LEFT INTRO PANEL */}
          <aside className="vc-add-pet-intro">

            <div className="vc-add-pet-intro-top">
              <span className="vc-add-pet-intro-label">
                A NEW MEMBER
              </span>

              <div className="vc-add-pet-illustration">
                {petDetails.image ? (
                  <img
                    src={petDetails.image}
                    alt="Pet preview"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                ) : (
                  <FaPaw />
                )}
              </div>

              <h2>
                Welcome to the family!
              </h2>

              <p>
                A little profile today, a lifetime of
                better care tomorrow.
              </p>
            </div>

            <div className="vc-add-pet-intro-divider" />

            <div className="vc-add-pet-benefits">
              <div>
                <FaCheckCircle />
                <span>Keep your pet's details organized</span>
              </div>

              <div>
                <FaCheckCircle />
                <span>Manage appointments with ease</span>
              </div>

              <div>
                <FaCheckCircle />
                <span>Keep important care information handy</span>
              </div>
            </div>

            <div className="vc-add-pet-love">
              <FaHeart />
              <span>Because every pet deserves the best care.</span>
            </div>

            <FaPaw className="vc-add-pet-decoration" />
          </aside>

          {/* RIGHT FORM */}
          <section className="vc-add-pet-form-card">

            <div className="vc-add-pet-form-header">
              <div>
                <span className="vc-add-pet-section-label">
                  LET'S GET STARTED
                </span>

                <h2>Pet Information</h2>

                <p>
                  Tell us a little about your furry friend.
                </p>
              </div>

              <div className="vc-add-pet-form-icon">
                <FaDog />
              </div>
            </div>

            <form onSubmit={handleSave}>

              {/* BASIC INFORMATION */}
              <div className="vc-add-pet-group-heading">
                <span>01</span>
                <h3>Basic Information</h3>
              </div>

              <div className="vc-add-pet-fields">

                <div className="vc-add-pet-field">
                  <label htmlFor="name">
                    Pet Name <span>*</span>
                  </label>

                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="e.g. Max"
                    value={petDetails.name}
                    onChange={handleChange}
                    required
                    disabled={isSaving}
                  />
                </div>

                <div className="vc-add-pet-field">
                  <label htmlFor="species">
                    Species <span>*</span>
                  </label>

                  <select
                    id="species"
                    name="species"
                    value={petDetails.species}
                    onChange={handleChange}
                    required
                    disabled={isSaving}
                  >
                    <option value="">Choose species</option>
                    <option value="Dog">Dog</option>
                    <option value="Cat">Cat</option>
                    <option value="Bird">Bird</option>
                    <option value="Rabbit">Rabbit</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="vc-add-pet-field">
                  <label htmlFor="breed">Breed</label>

                  <input
                    type="text"
                    id="breed"
                    name="breed"
                    placeholder="e.g. Golden Retriever"
                    value={petDetails.breed}
                    onChange={handleChange}
                    disabled={isSaving}
                  />
                </div>

                <div className="vc-add-pet-field">
                  <label htmlFor="gender">
                    Gender <span>*</span>
                  </label>

                  <select
                    id="gender"
                    name="gender"
                    value={petDetails.gender}
                    onChange={handleChange}
                    required
                    disabled={isSaving}
                  >
                    <option value="">Choose gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>

                <div className="vc-add-pet-field">
                  <label htmlFor="dob">
                    Date of Birth <span>*</span>
                  </label>

                  <input
                    type="date"
                    id="dob"
                    name="dob"
                    max={new Date().toISOString().split("T")[0]}
                    value={petDetails.dob}
                    onChange={handleChange}
                    required
                    disabled={isSaving}
                  />
                </div>

                <div className="vc-add-pet-field">
                  <label htmlFor="color">Color</label>

                  <input
                    type="text"
                    id="color"
                    name="color"
                    placeholder="e.g. Golden, Black, White"
                    value={petDetails.color}
                    onChange={handleChange}
                    disabled={isSaving}
                  />
                </div>

                <div className="vc-add-pet-field">
                  <label htmlFor="weight">Weight</label>

                  <div className="vc-add-pet-input-unit">
                    <input
                      type="number"
                      id="weight"
                      name="weight"
                      placeholder="Enter weight"
                      min="0"
                      step="0.1"
                      value={petDetails.weight}
                      onChange={handleChange}
                      disabled={isSaving}
                    />
                    <span>kg</span>
                  </div>
                </div>

                <div className="vc-add-pet-field">
                  <label htmlFor="microchipId">Microchip ID</label>

                  <input
                    type="text"
                    id="microchipId"
                    name="microchipId"
                    placeholder="Enter microchip ID"
                    value={petDetails.microchipId}
                    onChange={handleChange}
                    disabled={isSaving}
                  />
                </div>

              </div>

              {/* ADDITIONAL DETAILS */}
              <div className="vc-add-pet-group-heading vc-add-pet-secondary-heading">
                <span>02</span>
                <h3>Additional Details</h3>
              </div>

              <div className="vc-add-pet-fields">

                <div className="vc-add-pet-field vc-add-pet-full">
                  <label htmlFor="image">
                    <FaImage />
                    Pet Image URL
                  </label>

                  <input
                    type="url"
                    id="image"
                    name="image"
                    placeholder="https://example.com/pet-image.jpg"
                    value={petDetails.image}
                    onChange={handleChange}
                    disabled={isSaving}
                  />

                  <small>
                    Optional — add a photo to personalize your pet's profile.
                  </small>
                </div>

                <div className="vc-add-pet-field vc-add-pet-full">
                  <label htmlFor="notes">
                    Additional Notes
                  </label>

                  <textarea
                    id="notes"
                    name="notes"
                    rows="4"
                    placeholder="Mention allergies, medical conditions, special care needs or anything important..."
                    value={petDetails.notes}
                    onChange={handleChange}
                    disabled={isSaving}
                  />
                </div>

              </div>

              {/* FORM ACTIONS */}
              <div className="vc-add-pet-actions">

                <Link
                  to="/user/pets"
                  className="vc-add-pet-cancel"
                >
                  Cancel
                </Link>

                <button
                  type="submit"
                  className="vc-add-pet-submit"
                  disabled={isSaving}
                >
                  {isSaving ? (
                    "Adding Pet..."
                  ) : (
                    <>
                      <FaPlus />
                      Add Pet
                    </>
                  )}
                </button>

              </div>

            </form>
          </section>
        </div>

        <footer className="vc-add-pet-footer">
          <FaHeart />
          <span>
            Every pet is family. Let's make their care special.
          </span>
        </footer>

      </main>
    </div>
  );
}

export default AddPet;
