import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import "../css/WhatsAppButton.css";

function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/918370048700"
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-btn"
    >
      <FaWhatsapp />
    </a>
  );
}

export default WhatsAppButton;