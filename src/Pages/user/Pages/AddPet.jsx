
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaPaw, FaPlus, FaArrowLeft } from "react-icons/fa";
import "./AddPet.css";
import DashboardSidebar from "../../../Components/DashboardSidebar";
import { savePetApi } from "../../../services/apiServices";

function AddPet() {
  const navigate = useNavigate()
   const [petDetails, setPetDetails] = useState({
    name : "",
    species: "",
    breed : "",
    gender : "",
    dob : "",
    color : "",
    weight : "",
    microchipId : "",
    image: "",
    notes : ""
  })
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
  const handleSave = async(e) => {
     e.preventDefault();
    const newPetDetails = {
      ...petDetails,
      userId : loggedInUser.id
    }
   try{
     const response = await savePetApi(newPetDetails)

    if(response.status === 201){
      alert('Pet added successfully!')
      navigate('/user/pets')
    }
  }catch(error){
      alert('failed to add pet details')
  }
  }
 

  return (
    <div className="vc-add-pet-layout">
      <DashboardSidebar />

      <main className="vc-add-pet-main">

        {/* Header */}
        <header className="vc-add-pet-header">
          <div>
            <p className="vc-add-pet-greeting">
              Pet Parent Portal
            </p>
            <h1>Add a New Pet</h1>
            <p className="vc-add-pet-subtitle">
              Create a profile for your furry family member.
            </p>
          </div>

          <div className="vc-add-pet-user">
            <div className="vc-add-pet-user-avatar">
              P
            </div>
            <div>
              <strong>Pet Parent</strong>
              <small>Pet Owner</small>
            </div>
          </div>
        </header>

        {/* Welcome Banner */}
        <section className="vc-add-pet-banner">
          <div>
            <span className="vc-add-pet-banner-label">
              PET PROFILE
            </span>
            <h2>Every pet deserves the best care.</h2>
            <p>
              Add your pet's information to help us provide
              personalized veterinary care.
            </p>
          </div>

          <div className="vc-add-pet-banner-icon">
            <FaPaw />
          </div>
        </section>

        {/* Form Card */}
        <section className="vc-add-pet-card">

          <div className="vc-add-pet-card-header">
            <div>
              <h2>Basic Information</h2>
              <p>
                Enter your pet's details below.
              </p>
            </div>

            <span className="vc-add-pet-required">
              * Required fields
            </span>
          </div>

          <form onSubmit={handleSave}>
            <div className="vc-add-pet-form-grid">

              <div className="vc-form-group">
                <label htmlFor="name">Pet Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Enter your pet's name"
                  onChange={handleChange}
                   value={petDetails.name}
                  required
                />
              </div>

              <div className="vc-form-group">
                <label htmlFor="species">Species *</label>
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

              <div className="vc-form-group">
                <label htmlFor="breed">Breed</label>
                <input
                  type="text"
                  id="breed"
                  name="breed"
                  placeholder="Enter breed"
                  value={petDetails.breed}
                  onChange={handleChange}

                />
              </div>

              <div className="vc-form-group">
                <label htmlFor="gender">Gender *</label>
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

              <div className="vc-form-group">
                <label htmlFor="dateOfBirth">Date of Birth *</label>
                <input
                  type="date"
                  id="dateOfBirth"
                  name="dob"
                  value={petDetails.dob}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="vc-form-group">
                <label htmlFor="color">Color</label>
                <input
                  type="text"
                  id="color"
                  name="color"
                  placeholder="e.g. Golden, Black, White"
                  onChange={handleChange}
                   value={petDetails.color}
         
                />
              </div>

              <div className="vc-form-group">
                <label htmlFor="weight">Weight (kg)</label>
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
              </div>

              <div className="vc-form-group">
                <label htmlFor="microchipId">Microchip ID</label>
                <input
                  type="text"
                  id="microchipId"
                  name="microchipId"
                  placeholder="Enter microchip ID"
                  onChange={handleChange}
                   value={petDetails.microchipId}
     
              
                />
              </div>

              <div className="vc-form-group vc-form-full">
                <label htmlFor="image">Pet Image URL</label>
                <input
                  type="url"
                  id="image"
                  name="image"
                  placeholder="https://example.com/pet-image.jpg"
                  onChange={handleChange}
                   value={petDetails.image}
                
                />
                <small>
                  Optional. Leave empty to use a default pet image.
                </small>
              </div>

              <div className="vc-form-group vc-form-full">
                <label htmlFor="notes">Additional Notes</label>
                <textarea
                  id="notes"
                  name="notes"
                  placeholder="Allergies, special care needs, or other information..."
                  rows="4"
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

        {/* Helpful Tip */}
        <div className="vc-add-pet-tip">
          <span>💚</span>
          <p>
            Keeping your pet's profile updated helps us provide
            better veterinary care.
          </p>
        </div>

      </main>
    </div>
  );
}

export default AddPet;
