import React from "react";

function EditAppointmentModal({ appointment, pets, onChange, onClose, onSave
}) {
  return (
    <div className="vc-modal-overlay">
      <div className="vc-appointment-modal">

        <div className="vc-modal-header">
          <div>
            <p>EDIT APPOINTMENT</p>
            <h2>Edit Appointment</h2>
          </div>

          <button
            className="vc-modal-close"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className="vc-modal-section">

          <div className="vc-edit-field">
            <label>Pet</label>

            <select
              value={appointment.petId}
              onChange={(e) =>
                onChange({
                  ...appointment,
                  petId: e.target.value
                })
              }
            >
              {pets.map((pet) => (
                <option key={pet.id} value={pet.id}>
                  {pet.name}
                </option>
              ))}
            </select>
          </div>

          <div className="vc-edit-field">
            <label>Date</label>

            <input
              type="date"
              value={appointment.appointmentDate}
              onChange={(e) =>
                onChange({
                  ...appointment,
                  appointmentDate: e.target.value
                })
              }
            />
          </div>

          <div className="vc-edit-field">
            <label>Time</label>

            <select
              value={appointment.appointmentTime}
              onChange={(e) =>
                onChange({
                  ...appointment,
                  appointmentTime: e.target.value
                })
              }
            >
              <option value="">Select Time</option>
              <option value="09:00 AM">09:00 AM</option>
              <option value="10:00 AM">10:00 AM</option>
              <option value="10:30 AM">10:30 AM</option>
              <option value="11:00 AM">11:00 AM</option>
              <option value="02:00 PM">02:00 PM</option>
              <option value="03:00 PM">03:00 PM</option>
              <option value="04:00 PM">04:00 PM</option>
            </select>
          </div>

          <div className="vc-edit-field">
            <label>Appointment Type</label>

            <select
              value={appointment.appointmentType}
              onChange={(e) =>
                onChange({
                  ...appointment,
                  appointmentType: e.target.value
                })
              }
            >
              <option value="In-Clinic Visit">In-Clinic Visit</option>
              <option value="Home Visit">Home Visit</option>
            </select>
          </div>

          <div className="vc-edit-field">
            <label>Reason</label>

            <textarea
              value={appointment.reason}
              onChange={(e) =>
                onChange({
                  ...appointment,
                  reason: e.target.value
                })
              }
              placeholder="Enter reason for appointment"
            />
          </div>

        </div>

        <div className="vc-modal-footer">

          <button
            className="vc-edit-cancel"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            className="vc-edit-save"
            onClick={onSave}
          >
            Save Changes
          </button>

        </div>

      </div>
    </div>
  );
}

export default EditAppointmentModal;