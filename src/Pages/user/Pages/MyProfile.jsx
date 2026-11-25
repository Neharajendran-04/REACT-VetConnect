import React, { useState } from "react";
import {
  FaUser,
  FaBell,
  FaCamera,
  FaEnvelope,
  FaPhone,
  FaLock,
  FaEdit
} from "react-icons/fa";

import "./MyProfile.css";
import DashboardSidebar from "../../../Components/DashboardSidebar";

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

  const [showPhotoMenu, setShowPhotoMenu] = useState(false);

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
      alert("Please fill in all profile details!");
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

        alert("Profile updated successfully!");

        setIsEditing(false);

        window.location.reload();
      }

    } catch (error) {

      console.error(
        "Failed to update profile:",
        error
      );

      alert("Failed to update profile!");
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

      console.error(
        "Failed to change password:",
        error
      );

      alert("Failed to change password!");
    }
  };

  const handleProfileImage = async (e) => {

    const imageFile = e.target.files[0];

    if (!imageFile) {
      return;
    }

    if (!imageFile.type.startsWith("image/")) {
      alert("Please select an image file!");
      return;
    }

    try {

      const formData = new FormData();

      formData.append("file", imageFile);
      formData.append("upload_preset", "my-resume");

      const result = await fetch(
        "https://api.cloudinary.com/v1_1/ub2zzewy/image/upload",
        {
          method: "POST",
          body: formData
        }
      );

      const serverData = await result.json();

      if (!serverData.secure_url) {
        alert("Image upload failed!");
        return;
      }

      const imageUrl = serverData.secure_url;

      await editUserApi(
        loggedInUser.id,
        {
          profileImage: imageUrl
        }
      );

      const updatedUser = {
        ...loggedInUser,
        profileImage: imageUrl
      };

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify(updatedUser)
      );

      setShowPhotoMenu(false);

      alert("Profile picture updated successfully!");

      window.location.reload();

    } catch (error) {

      console.error(
        "Profile image upload failed:",
        error
      );

      alert("Failed to upload profile picture!");
    }
  };

  const handleRemoveProfileImage = async () => {

    const confirmRemove = window.confirm(
      "Are you sure you want to remove your profile picture?"
    );

    if (!confirmRemove) {
      return;
    }

    try {

      await editUserApi(
        loggedInUser.id,
        {
          profileImage: ""
        }
      );

      const updatedUser = {
        ...loggedInUser,
        profileImage: ""
      };

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify(updatedUser)
      );

      setShowPhotoMenu(false);

      alert("Profile picture removed successfully!");

      window.location.reload();

    } catch (error) {

      console.error(
        "Failed to remove profile picture:",
        error
      );

      alert("Failed to remove profile picture!");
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

            <FaBell />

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

                {loggedInUser?.profileImage ? (

                  <img
                    src={loggedInUser.profileImage}
                    alt="Profile"
                  />

                ) : (

                  profile.fullname
                    ?.charAt(0)
                    .toUpperCase() || "P"

                )}

              </div>

              <div className="vc-profile-photo-actions">

                <button
                  type="button"
                  className="vc-profile-photo-button"
                  title="Profile photo options"
                  onClick={() =>
                    setShowPhotoMenu(!showPhotoMenu)
                  }
                >
                  <FaCamera />
                </button>

                {showPhotoMenu && (

                  <div className="vc-profile-photo-menu">

                    <label className="vc-photo-menu-item">

                      Change Photo

                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          handleProfileImage(e);
                          setShowPhotoMenu(false);
                        }}
                      />

                    </label>

                    {loggedInUser?.profileImage && (

                      <button
                        type="button"
                        className="vc-photo-remove"
                        onClick={handleRemoveProfileImage}
                      >
                        Remove Photo
                      </button>

                    )}

                  </div>

                )}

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

        <div className="vc-profile-content-grid">

          <section className="vc-profile-info-card">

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

          <section className="vc-profile-info-card">

            <div className="vc-profile-section-heading">

              <div>

                <h3>
                  Account Information
                </h3>

                <p>
                  Your VetConnect account details
                </p>

              </div>

              <FaUser />

            </div>

            <div className="vc-profile-info-grid">

              <div className="vc-profile-info-item">

                <span>User ID</span>

                <strong>
                  {loggedInUser?.id || "Not available"}
                </strong>

              </div>

              <div className="vc-profile-info-item">

                <span>Account Role</span>

                <strong>
                  Pet Owner
                </strong>

              </div>

            </div>

          </section>

        </div>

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
