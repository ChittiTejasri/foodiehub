import React from "react";
import "./Banner.css";

function Banner() {
  return (
    <section className="hero-section">

      <div className="hero-content">

        <p className="hero-label">
          <span>✦</span> DELICIOUS FOOD, DELIVERED FAST
        </p>

        <h1>
          Order Your
          <br />
          Favourite <span>Food</span>
          <br />
          <span>Anytime!</span>
        </h1>

        <p className="hero-description">
          Discover delicious meals from the best restaurants
          near you. Fresh food, great taste, delivered
          straight to your door.
        </p>

        <div className="hero-search">
          <span className="search-icon">⌕</span>

          <input
            type="text"
            placeholder="Search for your favourite food..."
          />

          <button>Search</button>
        </div>

        <div className="hero-highlights">
          <div>
            <span>🚀</span> Fast Delivery
          </div>

          <div>
            <span>🍽️</span> Fresh Food
          </div>

          <div>
            <span>⭐</span> Top Rated
          </div>
        </div>

      </div>

      <div className="hero-image">
        <img
          src="https://static.vecteezy.com/system/resources/previews/047/021/782/large_2x/a-slice-of-freshly-baked-cheese-pizza-with-melted-mozzarella-free-photo.jpeg"
          alt="Freshly baked pizza"
        />

        <div className="hero-floating-card">
          <span className="floating-icon">⭐</span>

          <div>
            <h4>4.9 Rating</h4>
            <p>Customer favourite</p>
          </div>
        </div>
      </div>

    </section>
  );
}

export default Banner;