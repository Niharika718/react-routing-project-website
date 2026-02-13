import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ padding: "30px" }}>
      <h1>Welcome to My Website 👋</h1>

      <p style={{ fontSize: "18px" }}>
        This is a simple React Routing project with multiple pages like About,
        Contact, Recipes and Products.
      </p>

      <h2>Explore Pages:</h2>

      <div
  style={{
    display: "flex",
    gap: "15px",
    marginTop: "15px",
    flexWrap: "wrap",
  }}
>
  <Link
    to="/about"
    style={{
      textDecoration: "none",
      padding: "10px 18px",
      backgroundColor: "black",
      color: "white",
      borderRadius: "8px",
      fontSize: "16px",
      fontWeight: "600",
    }}
  >
    About
  </Link>

  <Link
    to="/contact"
    style={{
      textDecoration: "none",
      padding: "10px 18px",
      backgroundColor: "black",
      color: "white",
      borderRadius: "8px",
      fontSize: "16px",
      fontWeight: "600",
    }}
  >
    Contact
  </Link>

  <Link
    to="/recipes"
    style={{
      textDecoration: "none",
      padding: "10px 18px",
      backgroundColor: "black",
      color: "white",
      borderRadius: "8px",
      fontSize: "16px",
      fontWeight: "600",
    }}
  >
    Recipes
  </Link>

  <Link
    to="/product"
    style={{
      textDecoration: "none",
      padding: "10px 18px",
      backgroundColor: "black",
      color: "white",
      borderRadius: "8px",
      fontSize: "16px",
      fontWeight: "600",
    }}
  >
    Products
  </Link>
</div>


      <hr style={{ margin: "30px 0" }} />

      <h2>Project Features ✅</h2>

      <ul style={{ fontSize: "18px" }}>
        <li>React Router DOM navigation</li>
        <li>Products page using FakeStore API</li>
        <li>Multiple pages (Home, About, Contact, Recipes, Product)</li>
        <li>Simple UI and clean routing</li>
      </ul>
    </div>
  );
}

export default Home;
