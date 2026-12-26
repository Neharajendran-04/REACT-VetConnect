import { useEffect, useState } from "react";
import { FaSearch, FaTimes, FaReply } from "react-icons/fa";
import Swal from "sweetalert2";

import AdminNav from "../Components/AdminNav";
import { getMessagesApi } from "../../../services/apiServices";
import "./ManageMessage.css";

const formatDate = (date, withTime = false) => {
  if (!date) return "-";
  const value = new Date(date);
  return withTime ? value.toLocaleString() : value.toLocaleDateString();
};

function ManageMessage() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    getMessagesApi()
      .then((response) => setMessages(response.data))
      .catch((error) => {
        console.error("Unable to load messages:", error);
        Swal.fire({ icon: "error", title: "Unable to load messages" });
      })
      .finally(() => setLoading(false));
  }, []);

  const term = search.trim().toLowerCase();

  // Newest first
  const filtered = messages
    .filter((item) =>
      [item.name, item.email, item.message].some((v) =>
        (v || "").toLowerCase().includes(term)
      )
    )
    .sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));

  const initial = (item) => (item.name || "?").charAt(0).toUpperCase();

  return (
    <div className="admin-messages-page">
      <AdminNav />

      <main className="admin-messages-main">
        <header className="mm-hero">
          <h1>Messages</h1>
          <p>
            {messages.length} {messages.length === 1 ? "message" : "messages"} from
            the contact form
          </p>
        </header>

        <div className="mm-search">
          <FaSearch />
          <input
            type="text"
            aria-label="Search messages"
            placeholder="Search by name, email or message"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {loading && <p>Loading messages...</p>}
        {!loading && filtered.length === 0 && <p>No messages found.</p>}

        <div className="mm-list">
          {filtered.map((item) => (
            <button
              type="button"
              className="mm-item"
              key={item.id}
              onClick={() => setSelected(item)}
            >
              <span className="mm-avatar">{initial(item)}</span>
              <span className="mm-text">
                <b>{item.name || "-"}</b>
                <small>{item.email || "-"}</small>
                <span>{item.message || "-"}</span>
              </span>
              <small>{formatDate(item.date)}</small>
            </button>
          ))}
        </div>
      </main>

      {selected && (
        <div className="mm-overlay">
          <div className="mm-modal">
            <div className="mm-modal-header">
              <span className="mm-avatar">{initial(selected)}</span>
              <div>
                <h2>{selected.name || "-"}</h2>
                <small>{selected.email || "-"}</small>
              </div>
              <button type="button" aria-label="Close" onClick={() => setSelected(null)}>
                <FaTimes />
              </button>
            </div>

            <small>{formatDate(selected.date, true)}</small>
            <p>{selected.message || "-"}</p>

            {selected.email && (
              <a className="mm-reply" href={`mailto:${selected.email}`}>
                <FaReply /> Reply by email
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default ManageMessage;
