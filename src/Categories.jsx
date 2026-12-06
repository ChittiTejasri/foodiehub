import React from "react";
import "./Categories.css";
function Categories() {
  const categories = [
    { name: "Pizza", emoji: "🍕", count: "12+ Items" },
    { name: "Burgers", emoji: "🍔", count: "10+ Items" },
    { name: "Biryani", emoji: "🍛", count: "15+ Items" },
    { name: "Desserts", emoji: "🍰", count: "8+ Items" }
  ];
  return (
    <section className="categories-section">
      <div className="section-header">
        <div>
          <p className="section-label">EXPLORE MENU</p>
          <h2>Browse by Category</h2>
        </div>
        <p className="section-description">
          Find something delicious for every craving.
        </p>
      </div>
      <div className="categories-grid">
        {categories.map((category, index) => (
          <div className="category-item" key={index}>
            <div className="category-icon">
              {category.emoji}
            </div>
            <h3>{category.name}</h3>
            <p>{category.count}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
export default Categories;