
import { useEffect, useState } from "react";
import {
  FaUserMd,
  FaSearch,
  FaPlus,
  FaEdit,
  FaTrash,
  FaStar,
  FaTimes,
} from "react-icons/fa";
import Swal from "sweetalert2";

import "./ManageDoctors.css";
import AdminNav from "../Components/AdminNav";
import { getVetsApi } from "../../../services/apiServices";
import axiosService from "../../../api/axiosService";

const EMPTY = {
  name: "",
  specialty: "",
  clinic: "",
  experience: "",
  rating: "",
  reviews: "",
  availability: "Available",
  image: "",
};

const AVAILABILITY_OPTIONS = [
  "Available",
  "Fully Booked",
  "Unavailable",
];

const FIELDS = [
  ["name", "Doctor name", { required: true }],
  ["specialty", "Specialty", { required: true }],
  ["clinic", "Clinic", { required: true }],
  ["experience", "Experience", { required: true, placeholder: "e.g. 8 years experience" }],
  ["rating", "Rating", { required: true, type: "number", min: 0, max: 5, step: 0.1 }],
  ["reviews", "Reviews", { required: true, type: "number", min: 0 }],
  ["image", "Image URL", { type: "url", placeholder: "https://..." }],
];

const slug = (text = "") => text.toLowerCase().replaceAll(" ", "-");

const notify = (icon, title) =>
  Swal.fire({
    icon,
    title,
    confirmButtonColor: "#087f70",
  });

function ManageDoctors() {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("All");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(null);

  const getDoctors = async () => {
    try {
      const response = await getVetsApi();

      const updatedDoctors = response.data.map((doctor) => ({
        ...doctor,
        availability:
          doctor.availability === "Available Today" ||
          doctor.availability === "Available Tomorrow"
            ? "Available"
            : doctor.availability,
      }));

      setDoctors(updatedDoctors);
    } catch (error) {
      notify("error", "Unable to load veterinarians");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getDoctors();
  }, []);

  const specialties = [
    ...new Set(doctors.map((doctor) => doctor.specialty).filter(Boolean)),
  ];

  const available = doctors.filter(
    (doctor) => doctor.availability === "Available"
  ).length;

  const term = search.trim().toLowerCase();

  const filtered = doctors.filter(
    (doctor) =>
      (specialty === "All" || doctor.specialty === specialty) &&
      [doctor.name, doctor.clinic, doctor.specialty].some((value) =>
        (value || "").toLowerCase().includes(term)
      )
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const saveDoctor = async (e) => {
    e.preventDefault();

    const { id, ...fields } = form;

    const data = {
      ...fields,
      rating: Number(form.rating),
      reviews: Number(form.reviews),
    };

    setSaving(true);

    try {
      if (id) {
        await axiosService("PATCH", `/vets/${id}`, data);
      } else {
        await axiosService("POST", "/vets", data);
      }

      setForm(null);
      await getDoctors();

      notify("success", id ? "Doctor updated" : "Doctor added");
    } catch (error) {
      notify("error", "Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  const deleteDoctor = async (doctor) => {
    const result = await Swal.fire({
      icon: "warning",
      title: `Delete ${doctor.name}?`,
      text: "This cannot be undone.",
      showCancelButton: true,
      confirmButtonText: "Delete",
      confirmButtonColor: "#b53d4b",
    });

    if (!result.isConfirmed) return;

    try {
      await axiosService("DELETE", `/vets/${doctor.id}`);
      await getDoctors();
      notify("success", "Doctor deleted");
    } catch (error) {
      notify("error", "Unable to delete doctor");
    }
  };

  const openEdit = (doctor) => {
    const values = Object.fromEntries(
      Object.entries(EMPTY).map(([key, fallback]) => [
        key,
        doctor[key] === "Available Today" ||
        doctor[key] === "Available Tomorrow"
          ? "Available"
          : doctor[key] ?? fallback,
      ])
    );

    setForm({ id: doctor.id, ...values });
  };

  return (
    <div className="admin-doctors-layout">
      <AdminNav />

      <main className="admin-doctors-main">
        <header className="md-hero">
          <div>
            <h1>Manage Doctors</h1>
            <p>
              {doctors.length} veterinarians, {available} available,{" "}
              {specialties.length} specialties
            </p>
          </div>

          <button
            type="button"
            className="md-add"
            onClick={() => setForm({ ...EMPTY })}
          >
            <FaPlus /> Add doctor
          </button>
        </header>

        <div className="md-toolbar">
          <div className="md-search">
            <FaSearch />
            <input
              type="text"
              aria-label="Search doctors"
              placeholder="Search by doctor, specialty or clinic"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="md-chips">
            {["All", ...specialties].map((item) => (
              <button
                type="button"
                key={item}
                className={specialty === item ? "active" : ""}
                onClick={() => setSpecialty(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {loading && <p>Loading veterinarians...</p>}

        {!loading && filtered.length === 0 && <p>No doctors found.</p>}

        <div className="md-grid">
          {filtered.map((doctor) => (
            <article className="md-card" key={doctor.id}>
              <div className="md-card-head">
                <div className="md-photo">
                  {doctor.image ? (
                    <img src={doctor.image} alt={doctor.name} />
                  ) : (
                    <FaUserMd />
                  )}
                </div>

                <div>
                  <h2>{doctor.name}</h2>
                  <span>{doctor.specialty}</span>
                </div>
              </div>

              <p>{doctor.clinic}</p>
              <p>{doctor.experience}</p>

              <div className="md-row">
                <span className="md-rating">
                  <FaStar /> {doctor.rating}{" "}
                  <small>({doctor.reviews})</small>
                </span>

                <span className={`md-status ${slug(doctor.availability)}`}>
                  {doctor.availability}
                </span>
              </div>

              <div className="md-actions">
                <button type="button" onClick={() => openEdit(doctor)}>
                  <FaEdit /> Edit
                </button>

                <button
                  type="button"
                  className="danger"
                  onClick={() => deleteDoctor(doctor)}
                >
                  <FaTrash /> Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      </main>

      {form && (
        <div className="md-overlay">
          <form className="md-modal" onSubmit={saveDoctor}>
            <div className="md-row">
              <h2>{form.id ? "Edit doctor" : "Add doctor"}</h2>

              <button
                type="button"
                className="md-close"
                aria-label="Close"
                onClick={() => setForm(null)}
              >
                <FaTimes />
              </button>
            </div>

            <div className="md-fields">
              {FIELDS.map(([name, label, props]) => (
                <label key={name}>
                  {label}
                  <input
                    name={name}
                    value={form[name]}
                    onChange={handleChange}
                    {...props}
                  />
                </label>
              ))}

              <label>
                Availability
                <select
                  name="availability"
                  value={form.availability}
                  onChange={handleChange}
                >
                  {AVAILABILITY_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="md-actions">
              <button
                type="button"
                className="plain"
                onClick={() => setForm(null)}
              >
                Cancel
              </button>

              <button type="submit" disabled={saving}>
                {saving
                  ? "Saving..."
                  : form.id
                    ? "Update doctor"
                    : "Add doctor"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default ManageDoctors;
