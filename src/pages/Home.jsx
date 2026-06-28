import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Brands from "../components/Brands";
import FeaturedProducts from "../components/FeaturedProducts";
import SpecialOffers from "../components/SpecialOffers";
import Reviews from "../components/Reviews";
import Footer from "../components/Footer";
import Location from "../components/Location";
import LoginPopup from "../components/LoginPopup";

function Home() {
  const [showLogin, setShowLogin] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const loggedInUser = JSON.parse(
        localStorage.getItem("mobiworld_loggedin")
      );

      // If user not logged in and scrolls 300px
      if (!loggedInUser && window.scrollY > 300) {
        setShowLogin(true);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);

  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Brand Section */}
      <Brands />

      {/* Featured Products */}
      <FeaturedProducts />

      {/* Special Offers */}
      <SpecialOffers />

      {/* Location */}
      <Location />

      {/* Customer Reviews */}
      <Reviews />

      {/* Footer */}
      <Footer />

      {/* Login Popup */}
      {showLogin && (
        <LoginPopup
          closePopup={() => setShowLogin(false)}
        />
      )}
    </>
  );
}

export default Home;