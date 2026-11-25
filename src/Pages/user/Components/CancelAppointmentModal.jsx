import React from "react";

function CancelAppointmentModal({ appointment, onClose, onConfirm }) {
  return (
    <div className="vc-modal-overlay">
      <div className="vc-appointment-modal">

        <div className="vc-modal-header">
          <div>
            <p>CANCEL APPOINTMENT</p>
            <h2>Cancel Appointment</h2>
          </div>

          <button
            className="vc-modal-close"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className="vc-modal-section">
          <p>
            Are you sure you want to cancel this appointment?
          </p>

          <p>
            <strong>
              {appointment.appointmentDate} at{" "}
              {appointment.appointmentTime}
            </strong>
          </p>
        </div>

        <div className="vc-modal-footer">

          <button
            className="vc-edit-cancel"
            onClick={onClose}
          >
            Keep Appointment
          </button>

          <button
            className="vc-edit-save"
            onClick={onConfirm}
          >
            Confirm Cancellation
          </button>

        </div>

      </div>
    </div>
  );
}

export default CancelAppointmentModal;