import React from 'react'

function ViewAppointmentModal({ appointment, pets, vets, onClose }) {

  const pet = pets.find(
  pet => String(pet.id) === String(appointment.petId)
);

const vet = vets.find(
  vet => String(vet.id) === String(appointment.vetId)
);

const calculateAge = (dob) => {
  const birthDate = new Date(dob);
  const today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();

  const monthDifference = today.getMonth() - birthDate.getMonth();

  if (
    monthDifference < 0 ||
    (monthDifference === 0 && today.getDate() < birthDate.getDate())
  ) {
    age--;
  }

  return age;
};

  return (
    <div className="vc-modal-overlay">
            <div className="vc-appointment-modal">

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
                      {pet?.dob ? `${calculateAge(pet.dob)} years` : "Not available"}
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
                      {vet?.name}
                    </strong>
                  </div>

                  <div>
                    <span>Specialty</span>
                    <strong>
                      {vet?.specialty}
                    </strong>
                  </div>

                  <div>
                    <span>Clinic</span>
                    <strong>
                      {vet?.clinic}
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

              <div className="vc-modal-footer">
                <button
                  onClick={onClose}
                >
                  Close
                </button>
              </div>

            </div>
          </div>
  )
}

export default ViewAppointmentModal
