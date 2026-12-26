
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaPaw,
  FaPlus,
  FaSearch,
  FaArrowRight,
  FaCalendarAlt,
  FaDog,
  FaCat,
} from "react-icons/fa";

import "./MyPets.css";
import DashboardSidebar from "../../../Components/DashboardSidebar";
import { getPetsApi } from "../../../services/apiServices";

const FILTERS = [
  { label: "All Pets", value: "", icon: FaPaw },
  { label: "Dogs", value: "dog", icon: FaDog },
  { label: "Cats", value: "cat", icon: FaCat },
];

const getAge = (dob) => {
  if (!dob) return "Not set";

  const birth = new Date(dob);

  if (Number.isNaN(birth.getTime())) return "Not set";

  const now = new Date();

  let months =
    (now.getFullYear() - birth.getFullYear()) * 12 +
    (now.getMonth() - birth.getMonth());

  if (now.getDate() < birth.getDate()) {
    months -= 1;
  }

  if (months < 0) return "Not set";

  if (months < 12) {
    return `${months} ${months === 1 ? "month" : "months"}`;
  }

  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;

  if (remainingMonths === 0) {
    return `${years} ${years === 1 ? "year" : "years"}`;
  }

  return `${years}y ${remainingMonths}m`;
};

function MyPets() {
  const [pets, setPets] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [species, setSpecies] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchPets = async () => {
      try {
        setLoading(true);
        setError("");

        const loggedInUser = JSON.parse(
          localStorage.getItem("loggedInUser") || "null"
        );

        if (!loggedInUser?.id) {
          if (active) {
            setError("Please log in to view your pets.");
          }
          return;
        }

        const response = await getPetsApi(loggedInUser.id);

        if (active) {
          setPets(
            Array.isArray(response.data) ? response.data : []
          );
        }
      } catch (err) {
        console.error("Failed to fetch pets:", err);

        if (active) {
          setError("Unable to load your pets. Please try again.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchPets();

    return () => {
      active = false;
    };
  }, []);

  const term = searchTerm.trim().toLowerCase();

  const filteredPets = pets.filter((pet) => {
    const matchesSpecies =
      !species || pet.species?.toLowerCase() === species;

    const matchesSearch = [pet.name, pet.breed].some((value) =>
      String(value || "").toLowerCase().includes(term)
    );

    return matchesSpecies && matchesSearch;
  });

  const clearFilters = () => {
    setSearchTerm("");
    setSpecies("");
  };

  return (
    <div className="vc-pets-layout">
      <DashboardSidebar />

      <main className="vc-pets-main">
        {/* PAGE HEADER */}

        <header className="vc-pets-header">
          <div className="vc-pets-header-text">
            <span className="vc-pets-eyebrow">
              <FaPaw />
              YOUR COMPANIONS
            </span>

            <h1>My Pets</h1>

            <p>
              Keep all your furry friends' information in one
              happy place.
            </p>
          </div>

          <Link
            to="/user/pets/add-pet"
            className="vc-pets-add-button"
          >
            <FaPlus />
            Add New Pet
          </Link>
        </header>

        {/* SUMMARY */}

        <section className="vc-pets-summary">
          <div className="vc-pets-summary-icon">
            <FaPaw />
          </div>

          <div className="vc-pets-summary-content">
            <h2>{loading ? "..." : pets.length}</h2>

            <p>
              {pets.length === 1
                ? "Registered Pet"
                : "Registered Pets"}
            </p>
          </div>

          <div className="vc-pets-summary-decoration">
            <FaPaw />
          </div>
        </section>

        {/* TOOLBAR */}

        <section className="vc-pets-toolbar">
          <div className="vc-pets-toolbar-heading">
            <h2>Your Companions</h2>
            <span>
              {loading
                ? "Loading..."
                : `${filteredPets.length} ${filteredPets.length === 1 ? "pet" : "pets"} found`}
            </span>
          </div>

          <div className="vc-pets-toolbar-controls">
            <div className="vc-pets-filters">
              {FILTERS.map((filter) => {
                const Icon = filter.icon;

                return (
                  <button
                    type="button"
                    key={filter.label}
                    className={
                      species === filter.value
                        ? "vc-pets-filter active"
                        : "vc-pets-filter"
                    }
                    onClick={() => setSpecies(filter.value)}
                    aria-pressed={species === filter.value}
                  >
                    <Icon />
                    {filter.label}
                  </button>
                );
              })}
            </div>

            <div className="vc-pets-search">
              <FaSearch />

              <input
                type="search"
                aria-label="Search pets"
                placeholder="Search name or breed..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </section>

        {/* LOADING */}

        {loading ? (
          <div className="vc-pets-message">
            <FaPaw />
            <h3>Loading your pets...</h3>
            <p>Getting your companions ready.</p>
          </div>
        ) : error ? (
          /* ERROR */

          <div className="vc-pets-message" role="alert">
            <FaPaw />
            <h3>Something went wrong</h3>
            <p>{error}</p>
          </div>
        ) : pets.length === 0 ? (
          /* EMPTY STATE */

          <div className="vc-pets-message">
            <div className="vc-pets-message-icon">
              <FaPaw />
            </div>

            <h3>No pets added yet</h3>

            <p>
              Add your first pet to start managing their
              information.
            </p>

            <Link
              to="/user/pets/add-pet"
              className="vc-pets-empty-button"
            >
              <FaPlus />
              Add Your First Pet
            </Link>
          </div>
        ) : filteredPets.length === 0 ? (
          /* NO SEARCH RESULTS */

          <div className="vc-pets-message">
            <div className="vc-pets-message-icon">
              <FaSearch />
            </div>

            <h3>No matching pets found</h3>

            <p>
              Try another name, breed, or category.
            </p>

            <button
              type="button"
              className="vc-pets-clear-button"
              onClick={clearFilters}
            >
              Clear Filters
            </button>
          </div>
        ) : (
          /* PET CARDS */

          <section
            className="vc-pets-grid"
            aria-label="Your registered pets"
          >
            {filteredPets.map((pet) => (
              <article
                className="vc-pets-card"
                key={pet.id}
              >
                <div className="vc-pets-card-banner">
                  <span className="vc-pets-card-badge">
                    <FaPaw />
                    {pet.species || "Pet"}
                  </span>
                </div>

                <div className="vc-pets-photo">
                  <FaPaw className="vc-pets-placeholder" />

                  {pet.image && (
                    <img
                      src={pet.image}
                      alt={pet.name || "Pet"}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  )}
                </div>

                <div className="vc-pets-card-content">
                  <div className="vc-pets-card-heading">
                    <h2>{pet.name || "Unnamed Pet"}</h2>

                    <p>
                      {pet.breed || "Breed not specified"}
                    </p>
                  </div>

                  <div className="vc-pets-details">
                    <div className="vc-pets-detail">
                      <span>Age</span>
                      <strong>{getAge(pet.dob)}</strong>
                    </div>

                    <div className="vc-pets-detail">
                      <span>Gender</span>
                      <strong>
                        {pet.gender || "Not set"}
                      </strong>
                    </div>

                    <div className="vc-pets-detail">
                      <span>Weight</span>
                      <strong>
                        {pet.weight
                          ? `${pet.weight}`
                          : "Not set"}
                      </strong>
                    </div>
                  </div>

                  <div className="vc-pets-card-actions">
                    <Link
                      to={`/user/pets/${pet.id}`}
                      className="vc-pets-details-button"
                    >
                      View Profile
                      <FaArrowRight />
                    </Link>

                    <Link
                      to="/user/appointments/book"
                      className="vc-pets-book-button"
                    >
                      <FaCalendarAlt />
                      Book Visit
                    </Link>
                  </div>
                </div>
              </article>
            ))}

            {/* ADD ANOTHER PET */}

            <Link
              to="/user/pets/add-pet"
              className="vc-pets-add-card"
            >
              <div className="vc-pets-add-card-icon">
                <FaPlus />
              </div>

              <h3>Add Another Pet</h3>

              <p>
                Make room for another furry friend.
              </p>

              <span>
                Add Pet
                <FaArrowRight />
              </span>
            </Link>
          </section>
        )}
      </main>
    </div>
  );
}

export default MyPets;
