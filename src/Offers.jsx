
import React from "react";
import "./Offers.css";

function Offers() {
  return (
    <section className="offer-banner">

      <div className="offer-text">
        <p className="offer-label">SPECIAL OFFER</p>

        <h2>
          Delicious moments,
          <br />
          better prices!
        </h2>

        <p className="offer-description">
          Get 20% off on your first order.
          Enjoy your favourite food with an extra discount.
        </p>

        <button className="offer-code-btn">
          FIRST20
        </button>
      </div>

      <div className="offer-visual">

        <img
          src="https://images.openai.com/static-rsc-4/6tFZXoHdSYh-yfGK_X3oIonPDZaaZav4NocEqCrlN_hZ9emT5qMIYeYjUOX4Sz5XcXKbIza2M911e-bMx3hOQKKP4DzDzfYg2Z86sk7H59GXbyCOTjMWqHjBbc633S3l0OVpoV-tO5oPKGhP7cUulPsvNn5WyHkpcDSFA7NCuxbQFeiC7v2_LvvoOrEqNlaD?purpose=fullsize"
          alt="Delicious food"
          className="offer-food-image"
        />

        <div className="discount-circle">
          <span>GET</span>
          <h2>20%</h2>
          <span>OFF</span>
        </div>

      </div>

    </section>
  );
}

export default Offers;
