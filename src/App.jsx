
//Task -1
import React from "react";
import ReactDOM from "react-dom/client"

import Navbar from "./Navbar";
import Banner from "./Banner";
import Categories from "./Categories";
import FoodCard from "./FoodCard";
import Offers from "./Offers";
import Footer from "./Footer";


import "./App.css";

function App() {
  return (
    <div className="app-container">

      <Navbar />

      <main>
        <Banner />
        <Categories />
        <FoodCard />
        <Offers />
      </main>

      <Footer />

    </div>
  );
}

export default App;