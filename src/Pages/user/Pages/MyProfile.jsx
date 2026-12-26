import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaEnvelope,
  FaPhone,
  FaEdit,
  FaPaw,
  FaCalendarAlt,
  FaUser,
  FaLock,
} from "react-icons/fa";
import Swal from "sweetalert2";

import "./MyProfile.css";
import DashboardSidebar from "../../../Components/DashboardSidebar";
import {
  editUserApi,
  changePasswordApi,
} from "../../../services/apiServices";

const emptyPasswords = {
  currentPassword: "",
  newPassword: "",
  confirmPassword: "",
};

const profileFields = [
  ["fullname", "Full name", "text"],
  ["email", "Email address", "email"],
  ["phone", "Phone number", "tel"],
];

const passwordFields = [
  ["currentPassword", "Current password", "current-password"],
  ["newPassword", "New password", "new-password"],
  ["confirmPassword", "Confirm new password", "new-password"],
];

const notify = (icon, title, text) => {
  return Swal.fire({
    icon,
    title,
    text,
    confirmButtonColor: "#087f70",
  });
};

const getStoredUser = () => {
  try {
    return JSON.parse(
      localStorage.getItem("loggedInUser") || "null"
    );
  } catch {
    return null;
  }
};

const getProfileValues = (user) => ({
  fullname: user?.fullname || "",
  email: user?.email || "",
  phone: user?.phone || "",
});

function MyProfile() {
  const [loggedInUser, setLoggedInUser] = useState(getStoredUser);

  const [profile, setProfile] = useState(() =>
    getProfileValues(getStoredUser())
  );

  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [passwordData, setPasswordData] = useState(emptyPasswords);
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  const shown = getProfileValues(loggedInUser);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;

    setPasswordData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleEdit = () => {
    setProfile(getProfileValues(loggedInUser));
    setIsEditing(true);
  };

  const handleCancel = () => {
    setProfile(getProfileValues(loggedInUser));
    setIsEditing(false);
  };

  const togglePasswordForm = () => {
    if (isChangingPassword) return;

    setPasswordData(emptyPasswords);
    setShowPasswordForm((previous) => !previous);
  };

  const handleSave = async (e) => {
    e.preventDefault();

    if (!loggedInUser?.id) {
      notify(
        "error",
        "Not Logged In",
        "Please log in to update your profile."
      );
      return;
    }

    const updatedProfile = {
      fullname: profile.fullname.trim(),
      email: profile.email.trim(),
      phone: profile.phone.trim(),
    };

    if (Object.values(updatedProfile).some((value) => !value)) {
      notify(
        "warning",
        "Missing Information",
        "Please fill in all profile details."
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(updatedProfile.email)) {
      notify(
        "warning",
        "Invalid Email",
        "Please enter a valid email address."
      );
      return;
    }

    setIsSaving(true);

    try {
      const response = await editUserApi(
        loggedInUser.id,
        updatedProfile
      );

      if (response.status >= 200 && response.status < 300) {
        const updatedUser = {
          ...loggedInUser,
          ...updatedProfile,
        };

        localStorage.setItem(
          "loggedInUser",
          JSON.stringify(updatedUser)
        );

        setLoggedInUser(updatedUser);
        setProfile(updatedProfile);
        setIsEditing(false);

        notify(
          "success",
          "Profile Updated!",
          "Your profile has been updated successfully."
        );
      } else {
        throw new Error("Profile update failed");
      }
    } catch (error) {
      console.error("Profile update failed:", error);

      notify(
        "error",
        "Update Failed",
        "Failed to update your profile. Please try again."
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handlePasswordSave = async (e) => {
    e.preventDefault();

    if (!loggedInUser?.id) {
      notify(
        "error",
        "Not Logged In",
        "Please log in to change your password."
      );
      return;
    }

    const {
      currentPassword,
      newPassword,
      confirmPassword,
    } = passwordData;

    let problem = "";

    if (!currentPassword || !newPassword || !confirmPassword) {
      problem = "Please fill in all password fields.";
    } else if (newPassword !== confirmPassword) {
      problem = "New passwords do not match.";
    } else if (newPassword.length < 6) {
      problem = "New password must be at least 6 characters.";
    } else if (currentPassword === newPassword) {
      problem = "Your new password must be different.";
    }

    if (problem) {
      notify("warning", "Check Your Password", problem);
      return;
    }

    setIsChangingPassword(true);

    try {
      const response = await changePasswordApi(
        loggedInUser.id,
        {
          currentPassword,
          password: newPassword,
        }
      );

      if (response.status >= 200 && response.status < 300) {
        // Do not store passwords in localStorage.
        const updatedUser = { ...loggedInUser };
        delete updatedUser.password;

        localStorage.setItem(
          "loggedInUser",
          JSON.stringify(updatedUser)
        );

        setLoggedInUser(updatedUser);
        setPasswordData(emptyPasswords);
        setShowPasswordForm(false);

        notify(
          "success",
          "Password Changed",
          "Your password has been updated successfully."
        );
      } else {
        throw new Error("Password update failed");
      }
    } catch (error) {
      console.error("Password update failed:", error);

      notify(
        "error",
        "Update Failed",
        "Unable to change your password. Please check your current password."
      );
    } finally {
      setIsChangingPassword(false);
    }
  };

  return (
    <div className="vc-profile-layout">
      <DashboardSidebar />

      <main className="vc-profile-main">

        {/* PROFILE CARD */}
        <aside className="vc-profile-tag">
          <div className="vc-profile-avatar">
            {shown.fullname.trim().charAt(0).toUpperCase() || "P"}
          </div>

          <div className="vc-profile-identity">
            <h1>{shown.fullname || "Pet Parent"}</h1>

            <p>Pet owner · Active account</p>
          </div>

          <div className="vc-profile-contact">
            <span>
              <FaEnvelope />
              {shown.email || "Not available"}
            </span>

            <span>
              <FaPhone />
              {shown.phone || "Not available"}
            </span>
          </div>

          <button
            type="button"
            className="vc-profile-tag-button"
            onClick={handleEdit}
            disabled={isSaving}
          >
            <FaEdit />
            Edit Profile
          </button>
        </aside>

        {/* RIGHT CONTENT */}
        <div className="vc-profile-content">

          {/* QUICK LINKS */}
          <div className="vc-profile-links">
            <Link
              to="/user/pets"
              className="vc-profile-link"
            >
              <div className="vc-profile-link-icon">
                <FaPaw />
              </div>

              <div className="vc-profile-link-text">
                <strong>My Pets</strong>
                <span>View and manage your pets</span>
              </div>
            </Link>

            <Link
              to="/user/appointments"
              className="vc-profile-link vc-profile-link-warm"
            >
              <div className="vc-profile-link-icon">
                <FaCalendarAlt />
              </div>

              <div className="vc-profile-link-text">
                <strong>Appointments</strong>
                <span>Check your upcoming visits</span>
              </div>
            </Link>
          </div>

          {/* PERSONAL INFORMATION */}
          <section className="vc-profile-panel">
            <div className="vc-profile-section-heading">
              <FaUser />
              <h2>Personal Information</h2>
            </div>

            {isEditing ? (
              <form onSubmit={handleSave} noValidate>
                <div className="vc-profile-fields">
                  {profileFields.map(([name, label, type]) => (
                    <label key={name}>
                      {label}

                      <input
                        type={type}
                        name={name}
                        value={profile[name]}
                        onChange={handleChange}
                        disabled={isSaving}
                        autoComplete={
                          name === "fullname"
                            ? "name"
                            : name === "email"
                            ? "email"
                            : "tel"
                        }
                      />
                    </label>
                  ))}
                </div>

                <div className="vc-profile-actions">
                  <button
                    type="button"
                    className="vc-profile-button-outline"
                    onClick={handleCancel}
                    disabled={isSaving}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="vc-profile-button"
                    disabled={isSaving}
                  >
                    {isSaving ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </form>
            ) : (
              <dl className="vc-profile-fields">
                {profileFields.map(([name, label]) => (
                  <div key={name}>
                    <dt>{label}</dt>

                    <dd>
                      {shown[name] || "Not available"}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </section>

          {/* PASSWORD AND SECURITY */}
          <section className="vc-profile-panel">
            <div className="vc-profile-row">
              <div className="vc-profile-security-heading">
                <div className="vc-profile-section-heading">
                  <FaLock />
                  <h2>Password and Security</h2>
                </div>

                <p>Keep your account safe and secure</p>
              </div>

              <button
                type="button"
                className="vc-profile-button-outline"
                onClick={togglePasswordForm}
                disabled={isChangingPassword}
              >
                {showPasswordForm
                  ? "Cancel"
                  : "Change Password"}
              </button>
            </div>

            {showPasswordForm && (
              <form onSubmit={handlePasswordSave}>
                <div className="vc-profile-fields">
                  {passwordFields.map(
                    ([name, label, autoComplete]) => (
                      <label key={name}>
                        {label}

                        <input
                          type="password"
                          name={name}
                          autoComplete={autoComplete}
                          value={passwordData[name]}
                          onChange={handlePasswordChange}
                          disabled={isChangingPassword}
                          required
                        />
                      </label>
                    )
                  )}
                </div>

                <div className="vc-profile-actions">
                  <button
                    type="submit"
                    className="vc-profile-button"
                    disabled={isChangingPassword}
                  >
                    {isChangingPassword
                      ? "Updating..."
                      : "Update Password"}
                  </button>
                </div>
              </form>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}

export default MyProfile;