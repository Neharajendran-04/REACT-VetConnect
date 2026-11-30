import React, { useState } from "react";
import {
  FaUser,
  FaBell,
  FaEnvelope,
  FaPhone,
  FaLock,
  FaEdit
} from "react-icons/fa";

import "./MyProfile.css";
import DashboardSidebar from "../../../Components/DashboardSidebar";
import Swal from "sweetalert2";
import {
  editUserApi,
  changePasswordApi
} from "../../../services/apiServices";

function MyProfile() {

  const loggedInUser = JSON.parse(
    localStorage.getItem("loggedInUser") || "null"
  );

  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    fullname: loggedInUser?.fullname || "",
    email: loggedInUser?.email || "",
    phone: loggedInUser?.phone || ""
  });

  const [showPasswordForm, setShowPasswordForm] = useState(false);

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile({
      ...profile,
      [name]: value
    });
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setProfile({
      fullname: loggedInUser?.fullname || "",
      email: loggedInUser?.email || "",
      phone: loggedInUser?.phone || ""
    });

    setIsEditing(false);
  };

  const handleSave = async () => {

    if (
      !profile.fullname.trim() ||
      !profile.email.trim() ||
      !profile.phone.trim()
    ) {
      Swal.fire({
        icon: "warning",
        title: "Missing Information",
        text: "Please fill in all profile details."
      });
      return;
    }

    try {

      const editData = {
        fullname: profile.fullname,
        email: profile.email,
        phone: profile.phone
      };

      const response = await editUserApi(
        loggedInUser.id,
        editData
      );

      if (response.status === 200) {

        const updatedUser = {
          ...loggedInUser,
          fullname: profile.fullname,
          email: profile.email,
          phone: profile.phone
        };

        localStorage.setItem(
          "loggedInUser",
          JSON.stringify(updatedUser)
        );

        Swal.fire({
          icon: "success",
          title: "Profile Updated!",
          text: "Your profile has been updated successfully.",
          confirmButtonColor: "#087f70"
        });

        setIsEditing(false);

      }

    } catch (error) {


      Swal.fire({
        icon: "error",
        title: "Update Failed",
        text: "Failed to update your profile. Please try again.",
        confirmButtonColor: "#dc3545"
      });
    }
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;

    setPasswordData({
      ...passwordData,
      [name]: value
    });
  };

  const handlePasswordSave = async () => {

    if (
      !passwordData.currentPassword ||
      !passwordData.newPassword ||
      !passwordData.confirmPassword
    ) {
      alert("Please fill in all password fields!");
      return;
    }

    if (
      passwordData.currentPassword !==
      loggedInUser.password
    ) {
      alert("Current password is incorrect!");
      return;
    }

    if (
      passwordData.newPassword !==
      passwordData.confirmPassword
    ) {
      alert("New passwords do not match!");
      return;
    }

    if (passwordData.newPassword.length < 6) {
      alert("New password must be at least 6 characters!");
      return;
    }

    try {

      const response = await changePasswordApi(
        loggedInUser.id,
        {
          password: passwordData.newPassword
        }
      );

      if (response.status === 200) {

        const updatedUser = {
          ...loggedInUser,
          password: passwordData.newPassword
        };

        localStorage.setItem(
          "loggedInUser",
          JSON.stringify(updatedUser)
        );

        alert("Password changed successfully!");

        setPasswordData({
          currentPassword: "",
          newPassword: "",
          confirmPassword: ""
        });

        setShowPasswordForm(false);
      }

    } catch (error) {

      Swal.fire({
        icon: "error",
        title: "Update Failed",
        text: "Failed to update your profile. Please try again.",
        confirmButtonColor: "#dc3545"
      });
    }
  };

  return (
    <div className="vc-profile-layout">

      <DashboardSidebar />

      <main className="vc-profile-main">

        <header className="vc-profile-header">

          <div>
            <span>Pet Parent Portal</span>

            <h1>My Profile</h1>

            <p>
              Manage your personal information
              and account settings.
            </p>
          </div>

          <div className="vc-profile-header-user">

            <div className="vc-profile-avatar-small">
              {profile.fullname
                ?.charAt(0)
                .toUpperCase() || "P"}
            </div>

            <strong>
              {profile.fullname || "Pet Parent"}
            </strong>

          </div>

        </header>

        <section className="vc-profile-card">

          <div className="vc-profile-cover"></div>

          <div className="vc-profile-identity">

            <div className="vc-profile-photo">

              <div className="vc-profile-photo-placeholder">
                {profile.fullname
                  ?.charAt(0)
                  .toUpperCase() || "P"}
              </div>

            </div>

            <div className="vc-profile-identity-info">

              <h2>
                {profile.fullname || "Pet Parent"}
              </h2>

              <p>
                Pet Parent · VetConnect Member
              </p>

              <span className="vc-profile-status">
                ● Active Account
              </span>

            </div>

            <button
              type="button"
              className="vc-profile-edit-button"
              onClick={handleEdit}
            >
              <FaEdit />
              Edit Profile
            </button>

          </div>

        </section>

        <section className="vc-profile-info-card vc-profile-personal-card">

          <div className="vc-profile-section-heading">

            <div>

              <h3>
                Personal Information
              </h3>

              <p>
                Your basic contact details
              </p>

            </div>

            <FaUser />

          </div>

          <div className="vc-profile-info-grid">

            <div className="vc-profile-info-item">

              <span>Full Name</span>

              {isEditing ? (

                <input
                  type="text"
                  name="fullname"
                  value={profile.fullname}
                  onChange={handleChange}
                />

              ) : (

                <strong>
                  {profile.fullname || "Not available"}
                </strong>

              )}

            </div>

            <div className="vc-profile-info-item">

              <span>Email Address</span>

              {isEditing ? (

                <div className="vc-profile-input-with-icon">

                  <FaEnvelope />

                  <input
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={handleChange}
                  />

                </div>

              ) : (

                <strong className="vc-profile-value-with-icon">

                  <FaEnvelope />

                  {profile.email || "Not available"}

                </strong>

              )}

            </div>

            <div className="vc-profile-info-item">

              <span>Phone Number</span>

              {isEditing ? (

                <div className="vc-profile-input-with-icon">

                  <FaPhone />

                  <input
                    type="text"
                    name="phone"
                    value={profile.phone}
                    onChange={handleChange}
                  />

                </div>

              ) : (

                <strong className="vc-profile-value-with-icon">

                  <FaPhone />

                  {profile.phone || "Not available"}

                </strong>

              )}

            </div>

            <div className="vc-profile-info-item">

              <span>Account Type</span>

              <strong>
                Pet Owner
              </strong>

            </div>

          </div>

        </section>

        <section className="vc-profile-info-card vc-profile-password-card">

          <div className="vc-profile-section-heading">

            <div>

              <h3>
                Account Security
              </h3>

              <p>
                Manage your password and security
              </p>

            </div>

            <FaLock />

          </div>

          <div className="vc-profile-password-row">

            <div>

              <strong>
                Password
              </strong>

              <p>
                ••••••••••••
              </p>

            </div>

            <button
              type="button"
              className="vc-profile-change-password"
              onClick={() =>
                setShowPasswordForm(!showPasswordForm)
              }
            >
              {showPasswordForm
                ? "Cancel"
                : "Change Password"}
            </button>

          </div>

          {showPasswordForm && (

            <div className="vc-password-form">

              <div className="vc-password-field">

                <label>
                  Current Password
                </label>

                <input
                  type="password"
                  name="currentPassword"
                  value={passwordData.currentPassword}
                  onChange={handlePasswordChange}
                  placeholder="Enter current password"
                />

              </div>

              <div className="vc-password-field">

                <label>
                  New Password
                </label>

                <input
                  type="password"
                  name="newPassword"
                  value={passwordData.newPassword}
                  onChange={handlePasswordChange}
                  placeholder="Enter new password"
                />

              </div>

              <div className="vc-password-field">

                <label>
                  Confirm New Password
                </label>

                <input
                  type="password"
                  name="confirmPassword"
                  value={passwordData.confirmPassword}
                  onChange={handlePasswordChange}
                  placeholder="Confirm new password"
                />

              </div>

              <button
                type="button"
                className="vc-profile-save-password"
                onClick={handlePasswordSave}
              >
                Update Password
              </button>

            </div>

          )}

        </section>

        {isEditing && (

          <div className="vc-profile-bottom-actions">

            <button
              type="button"
              className="vc-profile-cancel"
              onClick={handleCancel}
            >
              Cancel
            </button>

            <button
              type="button"
              className="vc-profile-save"
              onClick={handleSave}
            >
              Save Changes
            </button>

          </div>

        )}

      </main>

    </div>
  );
}

export default MyProfile;