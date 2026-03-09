import React from "react";
import "./Navigation.css";

function Navigation() {
  return (
    <>
      <div>
        <nav>
          <div className="logo">
            <img src="/image/brand_logo.png" alt="brand logo" />
          </div>
          <ul>
            <li href="#">HOME</li>
            <li href="#">LOCATION</li>
            <li href="#">MENU</li>
            <li href="#">ABOUT</li>
          </ul>
          <button>Login</button>
        </nav>
      </div>
    </>
  );
}

export default Navigation;
