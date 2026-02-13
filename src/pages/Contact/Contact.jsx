import React from "react";

function Contact() {
  return (
    <div style={{ padding: "30px" }}>
      <h1 style={{ fontSize: "40px", marginBottom: "10px" }}>Contact Me</h1>

      <p style={{ fontSize: "18px", lineHeight: "28px", maxWidth: "800px" }}>
        If you want to contact me regarding this project, you can reach me using
        the details below.
      </p>

      <div
        style={{
          marginTop: "25px",
          padding: "20px",
          border: "1px solid gray",
          borderRadius: "12px",
          maxWidth: "600px",
        }}
      >
        <h2 style={{ marginBottom: "15px" }}>My Details 📌</h2>

        <p style={{ fontSize: "18px", marginBottom: "8px" }}>
          <b>Name:</b> Niharika Challuri
        </p>

        <p style={{ fontSize: "18px", marginBottom: "8px" }}>
          <b>Email:</b> challuriniharika@gmail.com
        </p>

        <p style={{ fontSize: "18px", marginBottom: "8px" }}>
          <b>Mobile:</b> +91 7569814175
        </p>

<p style={{ fontSize: "18px", marginBottom: "8px" }}>
          <b>Address:</b> Hyderabad, Telangana
        </p>

        <p style={{ fontSize: "18px", marginBottom: "8px" }}>
          <b>Location:</b> India
        </p>


        <p style={{ fontSize: "18px", marginBottom: "0px" }}>
          <b>LinkedIn:</b>www.linkedin.com/in/challuri-niharika-487b7831a
        </p>

        <p style={{ fontSize: "18px", marginBottom: "8px" }}>
          <b>GitHub:</b> https://github.com/Niharika718
        </p>
      </div>
    </div>
  );
}

export default Contact;
