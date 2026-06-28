import {
  createContext,
  useState,
  useEffect,
} from "react";
import { toast } from "react-toastify";

export const WishlistContext =
  createContext();

function WishlistProvider({
  children,
}) {
  const [wishlistItems, setWishlistItems] =
    useState(
      JSON.parse(
        localStorage.getItem(
          "wishlist"
        )
      ) || []
    );

  // Save Wishlist
  useEffect(() => {
    localStorage.setItem(
      "wishlist",
      JSON.stringify(
        wishlistItems
      )
    );
  }, [wishlistItems]);

  // Add To Wishlist
  const addToWishlist = (
    product
  ) => {
    const exists =
      wishlistItems.find(
        (item) =>
          item._id === product._id
      );

    if (!exists) {
      setWishlistItems([
        ...wishlistItems,
        product,
      ]);

      toast.success(
        "Added to wishlist ❤️"
      );
    } else {
      toast.info(
        "Already in wishlist"
      );
    }
  };

  // Remove From Wishlist
  const removeFromWishlist = (
    id
  ) => {
    const updatedWishlist =
      wishlistItems.filter(
        (item) =>
          item._id !== id
      );

    setWishlistItems(
      updatedWishlist
    );

    toast.error(
      "Removed from wishlist"
    );
  };

  // Check Exists
  const isInWishlist = (
    id
  ) => {
    return wishlistItems.some(
      (item) =>
        item._id === id
    );
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export default WishlistProvider;