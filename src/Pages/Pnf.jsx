import React from "react";
import { Link } from "react-router-dom";
import "./Pnf.css";

function Pnf() {
  return (
    <div className="vc-not-found-page">

      <div className="vc-not-found-content">

        <img
          src="https://cdnl.iconscout.com/lottie/premium/thumb/404-error-animation-gif-download-4699349.gif"
          alt="Page not found"
          className="vc-not-found-gif"
        />

        <h2>Page Not Found</h2>

        <p>
          Sorry, the page you're looking for doesn't exist.
        </p>

        <Link to="/" className="vc-not-found-button">
          Back to Home
        </Link>

      </div>

    </div>
  );
}

export default Pnf;