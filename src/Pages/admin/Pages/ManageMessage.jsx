import { useEffect, useState } from "react";
import { FaEye, FaTimes } from "react-icons/fa";
import AdminNav from "../Components/AdminNav";
import { getMessagesApi } from "../../../services/apiServices";
import "./ManageMessage.css";

function ManageMessage() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState(null);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const response = await getMessagesApi();
        setMessages(response.data);
      } catch (error) {
        console.error("Unable to load messages:", error);
        alert("Unable to load messages");
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, []);

  return (
    <div className="admin-messages-page">

      <AdminNav />

      <main className="admin-messages-main">


        <div className="admin-messages-header">
          <div>
            <h1>Messages</h1>
            <p>View messages received from pet owners.</p>
          </div>

          <div className="admin-messages-profile">
            <div className="admin-messages-avatar">A</div>

            <div>
              <strong>Administrator</strong>
              <span>Admin</span>
            </div>
          </div>
        </div>

        <div className="admin-messages-card">

          <div className="admin-messages-card-header">
            <h2>Contact Messages</h2>
            <p>
              Messages submitted through the website contact form.
            </p>
          </div>

          <div className="admin-messages-table-wrapper">

            <table className="admin-messages-table">
  <thead>
    <tr>
      <th>Name</th>
      <th>Email</th>
      <th>Message</th>
      <th>Date</th>
      <th>Action</th>
    </tr>
  </thead>

  <tbody>
    {loading ? (
      <tr>
        <td colSpan="5" className="admin-messages-empty">
          Loading messages...
        </td>
      </tr>
    ) : messages.length === 0 ? (
      <tr>
        <td colSpan="5" className="admin-messages-empty">
          No messages found.
        </td>
      </tr>
    ) : (
      messages.map((message) => (
        <tr key={message.id}>
          <td>
            <strong>{message.name || "-"}</strong>
          </td>

          <td>{message.email || "-"}</td>

          <td className="admin-message-preview">
            {message.message || "-"}
          </td>

          <td>
            {message.date
              ? new Date(message.date).toLocaleDateString()
              : "-"}
          </td>

          <td>
            <button
              type="button"
              className="admin-messages-view-btn"
              onClick={() => setSelectedMessage(message)}
            >
              <FaEye />
              View
            </button>
          </td>
        </tr>
      ))
    )}
  </tbody>
</table>

          </div>

        </div>

      </main>

      {/* View Message Modal */}
      {selectedMessage && (
        <div className="admin-messages-modal-overlay">

          <div className="admin-messages-modal">

            <div className="admin-messages-modal-header">
              <h2>Message Details</h2>

              <button
                type="button"
                className="admin-messages-close-btn"
                onClick={() => setSelectedMessage(null)}
              >
                <FaTimes />
              </button>
            </div>

            <div className="admin-messages-modal-body">

  <div className="admin-messages-detail">
    <strong>Name</strong>
    <span>{selectedMessage.name || "-"}</span>
  </div>

  <div className="admin-messages-detail">
    <strong>Email</strong>
    <span>{selectedMessage.email || "-"}</span>
  </div>

  <div className="admin-messages-detail">
    <strong>Date</strong>
    <span>
      {selectedMessage.date
        ? new Date(selectedMessage.date).toLocaleString()
        : "-"}
    </span>
  </div>

  <div className="admin-messages-message">
    <strong>Message</strong>

    <p>
      {selectedMessage.message || "-"}
    </p>
  </div>

</div>

          </div>

        </div>
      )}

    </div>
  );
}

export default ManageMessage;
