import React, { useEffect, useState } from "react";
import "../css/SpecialOffers.css";
import { useNavigate } from "react-router-dom";

function SpecialOffers() {
  const navigate = useNavigate();

  const [offers, setOffers] = useState([
    {
      title: "iPhone Mega Sale",
      brand: "Apple",
      discount: "Up to 25% Off",
      timeLeft: { hours: 2, minutes: 12, seconds: 45 }
    },
    {
      title: "Samsung Festival Offer",
      brand: "Samsung",
      discount: "Flat ₹15,000 Off",
      timeLeft: { hours: 1, minutes: 8, seconds: 30 }
    },
    {
      title: "OnePlus Exclusive Deal",
      brand: "OnePlus",
      discount: "Buy 1 Get Free Buds",
      timeLeft: { hours: 3, minutes: 15, seconds: 20 }
    }
  ]);

  useEffect(() => {
    const timer = setInterval(() => {
      setOffers((prevOffers) =>
        prevOffers.map((offer) => {
          let { hours, minutes, seconds } = offer.timeLeft;

          // Stop when timer ends
          if (hours === 0 && minutes === 0 && seconds === 0) {
            return offer;
          }

          if (seconds > 0) {
            seconds--;
          } else if (minutes > 0) {
            minutes--;
            seconds = 59;
          } else if (hours > 0) {
            hours--;
            minutes = 59;
            seconds = 59;
          }

          return {
            ...offer,
            timeLeft: { hours, minutes, seconds }
          };
        })
      );
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleOfferClick = (brand) => {
    navigate(`/products?brand=${brand}`);
  };

  return (
    <section className="special-offers">
      <div className="offers-header">
        <h2>Special Offers</h2>
        <p>Grab the best deals before they end</p>
      </div>

      <div className="offers-container">
        {offers.map((offer, index) => {
          const isExpired =
            offer.timeLeft.hours === 0 &&
            offer.timeLeft.minutes === 0 &&
            offer.timeLeft.seconds === 0;

          return (
            <div className="offer-card" key={index}>
              <span className="offer-tag">
                {isExpired ? "EXPIRED" : "LIMITED"}
              </span>

              <h3>{offer.title}</h3>
              <p>{offer.discount}</p>

              <div className="countdown">
                <span>
                  {String(offer.timeLeft.hours).padStart(2, "0")}
                </span>
                <span>
                  {String(offer.timeLeft.minutes).padStart(2, "0")}
                </span>
                <span>
                  {String(offer.timeLeft.seconds).padStart(2, "0")}
                </span>
              </div>

              <button
                disabled={isExpired}
                onClick={() => handleOfferClick(offer.brand)}
              >
                {isExpired ? "Offer Ended" : "Shop Offer"}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default SpecialOffers;