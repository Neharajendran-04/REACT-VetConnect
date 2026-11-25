import { useEffect, useState } from "react";
import {
  FaUserMd,
  FaBell,
  FaSearch,
  FaPlus,
  FaEdit,
  FaTrash,
  FaStar,
  FaTimes
} from "react-icons/fa";
import "./ManageDoctors.css";
import AdminNav from "../Components/AdminNav";
import { getVetsApi } from "../../../services/apiServices";
import axiosService from "../../../api/axiosService";

function ManageDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("All");
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [editDoctor, setEditDoctor] = useState(null);

  const [doctorData, setDoctorData] = useState({
    name: "",
    specialty: "",
    clinic: "",
    experience: "",
    rating: "",
    reviews: "",
    availability: "Available Today",
    image: ""
  });

  const getDoctors = async () => {
    try {
      const response = await getVetsApi();
      setDoctors(response.data);
    } catch (error) {
      alert("Unable to load veterinarians");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getDoctors();
  }, []);

  const specialties = [
    ...new Set(
      doctors
        .map((doctor) => doctor.specialty)
        .filter(Boolean)
    )
  ];

  const availableDoctors = doctors.filter(
    (doctor) => doctor.availability === "Available Today"
  );

  const filteredDoctors = doctors.filter((doctor) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      doctor.name?.toLowerCase().includes(searchText) ||
      doctor.clinic?.toLowerCase().includes(searchText) ||
      doctor.specialty?.toLowerCase().includes(searchText);

    const matchesSpecialty =
      specialty === "All" ||
      doctor.specialty === specialty;

    return matchesSearch && matchesSpecialty;
  });

  const handleInputChange = (event) => {
    setDoctorData({
      ...doctorData,
      [event.target.name]: event.target.value
    });
  };

  const openAddModal = () => {
    setEditDoctor(null);

    setDoctorData({
      name: "",
      specialty: "",
      clinic: "",
      experience: "",
      rating: "",
      reviews: "",
      availability: "Available Today",
      image: ""
    });

    setShowModal(true);
  };

  const openEditModal = (doctor) => {
    setEditDoctor(doctor);

    setDoctorData({
      name: doctor.name || "",
      specialty: doctor.specialty || "",
      clinic: doctor.clinic || "",
      experience: doctor.experience || "",
      rating: doctor.rating || "",
      reviews: doctor.reviews || "",
      availability: doctor.availability || "Available Today",
      image: doctor.image || ""
    });

    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditDoctor(null);
  };

  const saveDoctor = async (event) => {
    event.preventDefault();

    const data = {
      name: doctorData.name,
      specialty: doctorData.specialty,
      clinic: doctorData.clinic,
      experience: doctorData.experience,
      rating: Number(doctorData.rating),
      reviews: Number(doctorData.reviews),
      availability: doctorData.availability,
      image: doctorData.image
    };

    try {
      if (editDoctor) {
        await axiosService(
          "PATCH",
          `/vets/${editDoctor.id}`,
          data
        );

        alert("Doctor updated successfully!");
      } else {
        await axiosService("POST", "/vets", data);

        alert("Doctor added successfully!");
      }

      closeModal();
      getDoctors();
    } catch (error) {
      alert("Something went wrong!");
    }
  };

  const deleteDoctor = async (doctorId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this doctor?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await axiosService("DELETE", `/vets/${doctorId}`);

      alert("Doctor deleted successfully!");

      getDoctors();
    } catch (error) {
      alert("Unable to delete doctor");
    }
  };

  return (
    <div className="admin-doctors-layout">
      <AdminNav />

      <main className="admin-doctors-main">
        <header className="admin-doctors-header">
          <div>
            <h1>Manage Doctors</h1>
            <p>
              Manage veterinarian profiles and clinic availability.
            </p>
          </div>

          <div className="admin-doctors-header-right">
            <button className="admin-doctors-notification">
              <FaBell />
            </button>

            <div className="admin-doctors-admin-profile">
              <div className="admin-doctors-avatar">A</div>

              <div>
                <strong>Administrator</strong>
                <span>Admin</span>
              </div>
            </div>
          </div>
        </header>

        <section className="admin-doctors-stats">
          <div className="admin-doctors-stat-card">
            <span>Total Doctors</span>
            <h2>{doctors.length}</h2>
            <p>Registered veterinarians</p>
          </div>

          <div className="admin-doctors-stat-card">
            <span>Available Today</span>
            <h2>{availableDoctors.length}</h2>
            <p>Currently available</p>
          </div>

          <div className="admin-doctors-stat-card">
            <span>Specialties</span>
            <h2>{specialties.length}</h2>
            <p>Areas of expertise</p>
          </div>
        </section>

        <section className="admin-doctors-content">
          <div className="admin-doctors-section-header">
            <div>
              <h2>Veterinarian Directory</h2>
              <p>
                View and manage registered veterinarians.
              </p>
            </div>

            <button
              className="admin-doctors-add-button"
              onClick={openAddModal}
            >
              <FaPlus /> Add Doctor
            </button>
          </div>

          <div className="admin-doctors-toolbar">
            <div className="admin-doctors-search">
              <FaSearch />

              <input
                type="text"
                placeholder="Search by doctor, specialty or clinic..."
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
              />
            </div>

            <select
              value={specialty}
              onChange={(event) =>
                setSpecialty(event.target.value)
              }
            >
              <option value="All">All Specialties</option>

              {specialties.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="admin-doctors-table-wrapper">
            <table className="admin-doctors-table">
              <thead>
                <tr>
                  <th>Veterinarian</th>
                  <th>Specialty</th>
                  <th>Clinic</th>
                  <th>Experience</th>
                  <th>Rating</th>
                  <th>Availability</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td
                      colSpan="7"
                      className="admin-doctors-empty"
                    >
                      Loading veterinarians...
                    </td>
                  </tr>
                ) : filteredDoctors.length === 0 ? (
                  <tr>
                    <td
                      colSpan="7"
                      className="admin-doctors-empty"
                    >
                      No doctors found.
                    </td>
                  </tr>
                ) : (
                  filteredDoctors.map((doctor) => (
                    <tr key={doctor.id}>
                      <td>
                        <div className="admin-doctors-doctor-cell">
                          <div className="admin-doctors-doctor-avatar">
                            {doctor.image ? (
                              <img
                                src={doctor.image}
                                alt={doctor.name}
                              />
                            ) : (
                              <FaUserMd />
                            )}
                          </div>

                          <strong>{doctor.name}</strong>
                        </div>
                      </td>

                      <td>{doctor.specialty}</td>

                      <td>{doctor.clinic}</td>

                      <td>{doctor.experience}</td>

                      <td>
                        <span className="admin-doctors-rating">
                          <FaStar />
                          {doctor.rating}

                          <small>
                            ({doctor.reviews})
                          </small>
                        </span>
                      </td>

                      <td>
                        <span
                          className={`admin-doctors-status ${
                            doctor.availability
                              ?.toLowerCase()
                              .replaceAll(" ", "-")
                          }`}
                        >
                          {doctor.availability}
                        </span>
                      </td>

                      <td>
                        <div className="admin-doctors-actions">
                          <button
                            title="Edit doctor"
                            onClick={() =>
                              openEditModal(doctor)
                            }
                          >
                            <FaEdit />
                          </button>

                          <button
                            className="delete"
                            title="Delete doctor"
                            onClick={() =>
                              deleteDoctor(doctor.id)
                            }
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="admin-doctors-table-footer">
            Showing {filteredDoctors.length} of{" "}
            {doctors.length} doctors
          </div>
        </section>
      </main>

      {showModal && (
        <div className="admin-doctors-modal-overlay">
          <div className="admin-doctors-modal">
            <div className="admin-doctors-modal-header">
              <div>
                <h2>
                  {editDoctor
                    ? "Edit Doctor"
                    : "Add Doctor"}
                </h2>

                <p>
                  {editDoctor
                    ? "Update veterinarian details."
                    : "Add a new veterinarian."}
                </p>
              </div>

              <button
                className="admin-doctors-modal-close"
                onClick={closeModal}
              >
                <FaTimes />
              </button>
            </div>

            <form onSubmit={saveDoctor}>
              <div className="admin-doctors-form-grid">
                <div className="admin-doctors-form-group">
                  <label>Doctor Name</label>

                  <input
                    type="text"
                    name="name"
                    value={doctorData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="admin-doctors-form-group">
                  <label>Specialty</label>

                  <input
                    type="text"
                    name="specialty"
                    value={doctorData.specialty}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="admin-doctors-form-group">
                  <label>Clinic</label>

                  <input
                    type="text"
                    name="clinic"
                    value={doctorData.clinic}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="admin-doctors-form-group">
                  <label>Experience</label>

                  <input
                    type="text"
                    name="experience"
                    value={doctorData.experience}
                    onChange={handleInputChange}
                    placeholder="e.g. 8 years experience"
                    required
                  />
                </div>

                <div className="admin-doctors-form-group">
                  <label>Rating</label>

                  <input
                    type="number"
                    name="rating"
                    value={doctorData.rating}
                    onChange={handleInputChange}
                    min="0"
                    max="5"
                    step="0.1"
                    required
                  />
                </div>

                <div className="admin-doctors-form-group">
                  <label>Reviews</label>

                  <input
                    type="number"
                    name="reviews"
                    value={doctorData.reviews}
                    onChange={handleInputChange}
                    min="0"
                    required
                  />
                </div>

                <div className="admin-doctors-form-group">
                  <label>Availability</label>

                  <select
                    name="availability"
                    value={doctorData.availability}
                    onChange={handleInputChange}
                  >
                    <option value="Available Today">
                      Available Today
                    </option>

                    <option value="Available Tomorrow">
                      Available Tomorrow
                    </option>

                    <option value="Unavailable">
                      Unavailable
                    </option>
                  </select>
                </div>

                <div className="admin-doctors-form-group">
                  <label>Image URL</label>

                  <input
                    type="url"
                    name="image"
                    value={doctorData.image}
                    onChange={handleInputChange}
                    placeholder="https://..."
                  />
                </div>
              </div>

              <div className="admin-doctors-modal-actions">
                <button
                  type="button"
                  className="admin-doctors-cancel-button"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="admin-doctors-save-button"
                >
                  {editDoctor
                    ? "Update Doctor"
                    : "Add Doctor"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default ManageDoctors;