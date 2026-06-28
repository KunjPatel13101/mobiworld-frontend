import React, { useContext } from "react";
import "../css/Wishlist.css";
import { WishlistContext } from "../context/WishlistContext";
import { CartContext } from "../context/CartContext";
import { FaTrash } from "react-icons/fa";
import Navbar from "../components/Navbar";

function Wishlist() {
  const { wishlistItems, removeFromWishlist } =
    useContext(WishlistContext);

  const { addToCart } = useContext(CartContext);

  if (wishlistItems.length === 0) {
    return (
      <>
        <Navbar />
        <section className="wishlist empty-wishlist">
          <h2>Your Wishlist Is Empty</h2>
          <p>Save your favorite products here.</p>
        </section>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <section className="wishlist">
        <h2>My Wishlist</h2>

        <div className="wishlist-grid">
          {wishlistItems.map((item) => (
            <div className="wishlist-card" key={item.id}>
              <button
                className="remove-btn"
                onClick={() => removeFromWishlist(item.id)}
              >
                <FaTrash />
              </button>

              <img src={item.image} alt={item.name} />

              <h3>{item.name}</h3>

              <p>{item.price}</p>

              <button
                className="cart-btn"
                onClick={() => addToCart(item)}
              >
                Move To Cart
              </button>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Wishlist;