import React from "react";
import "../css/Location.css";

function Location() {
  return (
    <section className="home-location">
      <h2>Visit Our Store</h2>
      <p>Gondal Bus Stand Road, Gondal, Gujarat</p>

      <div className="map-container">
        <iframe
          src="https://www.google.com/maps?q=Gondal+Bus+Stand+Road,+Gondal,+Gujarat&output=embed"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Mobi World Location"
        ></iframe>
      </div>
    </section>
  );
}

export default Location;