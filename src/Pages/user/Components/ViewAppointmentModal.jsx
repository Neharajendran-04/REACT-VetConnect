import React, { useRef } from "react";
import { FaFileDownload } from "react-icons/fa";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";

function ViewAppointmentModal({ appointment, pets, vets, onClose }) {
  const appointmentRef = useRef();

  const pet = pets.find(
    (pet) => String(pet.id) === String(appointment.petId)
  );

  const vet = vets.find(
    (vet) => String(vet.id) === String(appointment.vetId)
  );

  const calculateAge = (dob) => {
    const birthDate = new Date(dob);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    const monthDifference =
      today.getMonth() - birthDate.getMonth();

    if (
      monthDifference < 0 ||
      (monthDifference === 0 &&
        today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    return age;
  };

  const downloadAppointment = async () => {
    try {
      const previewTag = appointmentRef.current;

      const canvas = await html2canvas(previewTag, {
        scale: 2,
        useCORS: true,
      });

      canvas.toBlob(async (imgFile) => {
        const formData = new FormData();

        formData.append("file", imgFile);
        formData.append("upload_preset", "my-resume");

        const result = await fetch(
          "https://api.cloudinary.com/v1_1/ub2zzewy/image/upload",
          {
            method: "POST",
            body: formData,
          }
        );

        const serverData = await result.json();

        if (!result.ok) {
          console.error(serverData);
          alert("Failed to upload appointment. Please try again.");
          return;
        }

        const appointmentImg = serverData.secure_url;

        const pdf = new jsPDF("p", "mm", "a4");

        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();

        pdf.addImage(
          appointmentImg,
          "PNG",
          0,
          0,
          pageWidth,
          pageHeight
        );

        pdf.save(
          `VetConnect-Appointment-${appointment.appointmentDate}.pdf`
        );
      });
    } catch (error) {
      console.error("Download appointment error:", error);
      alert("Something went wrong while downloading the appointment.");
    }
  };

  return (
    <div className="vc-modal-overlay">
      <div className="vc-appointment-modal">

        <div ref={appointmentRef}>

          <div className="vc-modal-header">
            <div>
              <p>APPOINTMENT DETAILS</p>
              <h2>Appointment Information</h2>
            </div>

            <button
              className="vc-modal-close"
              onClick={onClose}
            >
              ×
            </button>
          </div>

          <div className="vc-modal-section">
            <h3>Appointment</h3>

            <div className="vc-modal-grid">
              <div>
                <span>Date</span>
                <strong>{appointment.appointmentDate}</strong>
              </div>

              <div>
                <span>Time</span>
                <strong>{appointment.appointmentTime}</strong>
              </div>

              <div>
                <span>Type</span>
                <strong>{appointment.appointmentType}</strong>
              </div>

              <div>
                <span>Status</span>
                <strong>{appointment.status}</strong>
              </div>
            </div>

            <div className="vc-modal-reason">
              <span>Reason</span>
              <strong>
                {appointment.reason || "No reason provided"}
              </strong>
            </div>
          </div>

          <div className="vc-modal-section">
            <h3>Pet</h3>

            <div className="vc-modal-grid">
              <div>
                <span>Name</span>
                <strong>
                  {pet?.name || "Not Available"}
                </strong>
              </div>

              <div>
                <span>Type</span>
                <strong>
                  {pet?.species || "Not available"}
                </strong>
              </div>

              <div>
                <span>Breed</span>
                <strong>
                  {pet?.breed || "Not available"}
                </strong>
              </div>

              <div>
                <span>Age</span>
                <strong>
                  {pet?.dob
                    ? `${calculateAge(pet.dob)} years`
                    : "Not available"}
                </strong>
              </div>
            </div>
          </div>

          <div className="vc-modal-section">
            <h3>Veterinarian</h3>

            <div className="vc-modal-grid">
              <div>
                <span>Name</span>
                <strong>
                  {vet?.name || "Not available"}
                </strong>
              </div>

              <div>
                <span>Specialty</span>
                <strong>
                  {vet?.specialty || "Not available"}
                </strong>
              </div>

              <div>
                <span>Clinic</span>
                <strong>
                  {vet?.clinic || "Not available"}
                </strong>
              </div>

              <div>
                <span>Rating</span>
                <strong>
                  ⭐ {vet?.rating || "N/A"}
                </strong>
              </div>
            </div>
          </div>

        </div>

        <div className="vc-modal-footer">
          <button
            className="vc-download-btn"
            onClick={downloadAppointment}
          >
            <FaFileDownload />
            Download Appointment
          </button>

          <button onClick={onClose}>
            Close
          </button>
        </div>

      </div>
    </div>
  );
}

export default ViewAppointmentModal;
