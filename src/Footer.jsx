import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-main">

        <div className="footer-about">

          <h2>
            Foodie<span>Hub.</span>
          </h2>

          <p>
            Delicious food, happy moments.
            We bring your favourite meals
            right to your doorstep.
          </p>

          <div className="social-icons">
            <span>f</span>
            <span>◎</span>
            <span>𝕏</span>
            <span>▶</span>
          </div>

        </div>

        <div className="footer-column">

          <h3>Quick Links</h3>

          <p>Home</p>
          <p>Menu</p>
          <p>Categories</p>
          <p>Offers</p>

        </div>

        <div className="footer-column">

          <h3>Contact Us</h3>

          <p>📍 Hyderabad, India</p>
          <p>✉ foodiehub@example.com</p>
          <p>☎ +91 98765 43210</p>

        </div>

        <div className="footer-column">

          <h3>Opening Hours</h3>

          <p>Monday - Friday</p>
          <p>9:00 AM - 10:00 PM</p>
          <p>Saturday - Sunday</p>
          <p>10:00 AM - 11:00 PM</p>

        </div>

      </div>

      <div className="footer-bottom">

        <p>
          © 2026 FoodieHub. All rights reserved.
        </p>

        <p>
          Made with ♥ for food lovers.
        </p>

      </div>

    </footer>
  );
}

export default Footer;