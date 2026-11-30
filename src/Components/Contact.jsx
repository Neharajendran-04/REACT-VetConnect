import React, { useState } from "react";
import { Container, Form, Button } from "react-bootstrap";
import {
  FaPaw,
  FaEnvelope,
  FaPhoneAlt,
  FaArrowUp
} from "react-icons/fa";
import Swal from "sweetalert2";
import "./Contact.css";
import { saveMessageApi } from "../services/apiServices";

function Contact() {
  const [messageData, setMessageData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setMessageData({
      ...messageData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await saveMessageApi({
        ...messageData,
        date: new Date().toISOString(),
        status: "unread"
      });

     Swal.fire({
  icon: "success",
  title: "Message Sent!",
  text: "Thank you for contacting VetConnect.",
  confirmButtonText: "Okay",
   confirmButtonColor: "#087f70"
});

      setMessageData({
        name: "",
        email: "",
        message: ""
      });
    } catch (error) {
      console.error("Failed to send message:", error);
      Swal.fire({
  icon: "error",
  title: "Message Failed",
  text: "Failed to send your message. Please try again.",
   confirmButtonColor: "#dc3545"
   
});
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <Container>
        <div className="contact-top">
          <div className="contact-intro">
            <span className="contact-eyebrow">
              <FaPaw /> LET'S CONNECT
            </span>

            <h2>
              Good care starts
              <br />
              with a <span>conversation.</span>
            </h2>

            <p>
              Whether you have a question or need help finding
              the right veterinarian, we're here for you.
            </p>

            <div className="contact-links">
              <div className="contact-info-item">
                <FaEnvelope />
                <span>support@vetconnect.com</span>
              </div>

              <div className="contact-info-item">
                <FaPhoneAlt />
                <span>+91 98765 43210</span>
              </div>
            </div>
          </div>

          <div className="contact-decoration">
            <div className="contact-circle">
              <FaPaw />
            </div>

            <span className="contact-note">
              A little care goes
              <br />
              a long way.
            </span>

            <span className="contact-number">01 — 04</span>
          </div>
        </div>

        <div className="contact-form-wrap">
          <div className="contact-form-heading">
            <span>HAVE SOMETHING TO ASK?</span>
            <h3>Drop us a message.</h3>
          </div>

          <Form onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <Form.Group>
                <Form.Label>Your name</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  placeholder="e.g. Alex Johnson"
                  value={messageData.name}
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group>
                <Form.Label>Email address</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={messageData.email}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
            </div>

            <Form.Group>
              <Form.Label>Message</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="message"
                placeholder="Tell us what's on your mind..."
                value={messageData.message}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Button
              type="submit"
              className="contact-send"
              disabled={loading}
            >
              {loading ? "Sending..." : "Send message"}
              {!loading && <FaArrowUp />}
            </Button>
          </Form>
        </div>

        <div className="contact-footer-note">
          <span>VETCONNECT · HERE FOR EVERY PAW</span>
          <FaPaw />
        </div>
      </Container>
    </section>
  );
}

export default Contact;