import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <main className="hero container">
      <div className="hero-content">
        <h1>YOUR FEET DESERVE THE BEST</h1>
        <p>
          YOUR FEET DESERVE THE BEST AND WE'RE HERE TO HELP YOU WITH OUR
          SHOES.YOUR FEET DESERVE THE BEST AND WE'RE HERE TO HELP YOU WITH OUR
          SHOES.
        </p>
        <div className="hero-btn">
          <button>SHOP NOW</button>
          <button className="category-btn">CATEGORY</button>
        </div>
        <div>
          <p>Also Available On</p>
          <div className="brand-icon">
            <img src="/image/amazon.png" alt="amazong logo" />
            <img src="/image/flipkart.png" alt="flipkart logo" />
          </div>
        </div>
      </div>
      <div className="hero-image">
        <img src="/image/shoe_image.png" alt="flipkart logo" />
      </div>
    </main>
  );
}

export default Hero;
