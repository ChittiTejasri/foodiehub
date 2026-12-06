import React from "react";
import "./FoodCard.css";

function FoodCard() {
  const foods = [
    {
      name: "Margherita Pizza",
      description: "Classic cheese and tomato",
      price: "₹249",
      rating: "4.8",
      time: "25 min",
      image:
        "https://static.vecteezy.com/system/resources/previews/022/994/042/non_2x/the-pepperoni-pizza-and-a-piece-of-streched-cheese-pizza-with-ai-generated-free-photo.jpg"
    },
    {
      name: "Classic Burger",
      description: "Juicy burger with fresh veggies",
      price: "₹159",
      rating: "4.6",
      time: "20 min",
      image:
        "https://tse3.mm.bing.net/th/id/OIP.7UwwQzPwjeOi3pvjbJiLiQHaD4?r=0&pid=Api&h=220&P=0"
    },
    {
      name: "Chicken Biryani",
      description: "Aromatic spices and tender chicken",
      price: "₹299",
      rating: "4.9",
      time: "30 min",
      image:
        "https://img.freepik.com/premium-photo/traditional-chicken-biryani-aromatic-indian-cuisine-food_1124848-123286.jpg?w=2000"
    },
    {
      name: "Chocolate Brownie",
      description: "Rich chocolate dessert",
      price: "₹129",
      rating: "4.7",
      time: "15 min",
      image:
        "https://www.livinggreenandfrugally.com/wp-content/uploads/Chocolate-Brownies-served-with-vanilla-ice-cream-.jpg"
    }
  ];
  return (
    <section className="popular-section">
      <div className="section-header">
        <div>
          <p className="section-label">BEST SELLERS</p>
          <h2>Popular Dishes</h2>
        </div>
        <p className="section-description">
          Delicious dishes our customers love.
        </p>
      </div>

      <div className="food-grid">

        {foods.map((food, index) => (
          <div className="food-card" key={index}>
            <div className="food-image-wrapper">
              <img src={food.image} alt={food.name} />

              <span className="food-badge">
                Popular
              </span>
            </div>
            <div className="food-card-content">
              <h3>{food.name}</h3>
              <p className="food-description">
                {food.description}
              </p>
              <div className="food-meta">
                <span className="food-rating">
                  ★ {food.rating}
                </span>
                <span className="food-delivery">
                  🕒 {food.time}
                </span>
              </div>
              <div className="food-bottom">
                <span className="food-price">
                  {food.price}
                </span>
                <button className="food-add-btn">
                  + Add
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
export default FoodCard;