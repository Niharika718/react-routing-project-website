import React from "react";

function About() {
  return (
    <div style={{ padding: "30px" }}>
      <h1 style={{ fontSize: "40px", marginBottom: "10px" }}>About What I Worked ON!😍</h1>

      <p style={{ fontSize: "18px", lineHeight: "28px", maxWidth: "800px" }}>
        This is a React Routing project where I created multiple pages using
        React Router DOM. It includes Home, About, Contact, Recipes and Products
        pages.
      </p>

      <div
        style={{
          marginTop: "25px",
          padding: "20px",
          border: "1px solid gray",
          borderRadius: "12px",
          maxWidth: "800px",
        }}
      >
        <h2 style={{ marginBottom: "10px" }}>What I learned ✅</h2>

        <ul style={{ fontSize: "18px", lineHeight: "30px" }}>
          <li>React Router DOM setup</li>
          <li>Navigation using Link</li>
          <li>Routes and Route usage</li>
          <li>Fetching products using FakeStore API</li>
        </ul>
      </div>
    </div>
    
  );
}


export default About;
