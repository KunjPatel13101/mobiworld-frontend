import {
  createContext,
  useState,
  useEffect,
} from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export const CartContext =
  createContext();

function CartProvider({
  children,
}) {
  const [cartItems, setCartItems] =
    useState(
      JSON.parse(
        localStorage.getItem("cart")
      ) || []
    );

  const navigate = useNavigate();

  // Save cart
  useEffect(() => {
    localStorage.setItem(
      "cart",
      JSON.stringify(cartItems)
    );
  }, [cartItems]);

  // Add To Cart
  const addToCart = (product) => {
    const loggedInUser =
      JSON.parse(
        localStorage.getItem(
          "mobiworld_loggedin"
        )
      );

    if (!loggedInUser) {
      toast.error(
        "Please register first"
      );
      navigate("/register");
      return;
    }

    const existingItem =
      cartItems.find(
        (item) =>
          item._id === product._id
      );

    if (existingItem) {
      const updatedCart =
        cartItems.map((item) =>
          item._id === product._id
            ? {
                ...item,
                quantity:
                  item.quantity + 1,
              }
            : item
        );

      setCartItems(updatedCart);

      toast.success(
        "Quantity updated in cart"
      );
    } else {
      setCartItems([
        ...cartItems,
        {
          ...product,
          quantity: 1,
        },
      ]);

      toast.success(
        "Product added to cart"
      );
    }

    navigate("/cart");
  };

  // Buy Now
  const buyNow = (product) => {
    const loggedInUser =
      JSON.parse(
        localStorage.getItem(
          "mobiworld_loggedin"
        )
      );

    if (!loggedInUser) {
      toast.error(
        "Please register first"
      );
      navigate("/register");
      return;
    }

    setCartItems([
      {
        ...product,
        quantity: 1,
      },
    ]);

    toast.success(
      "Proceeding to checkout"
    );

    navigate("/checkout");
  };

  // Remove Item
  const removeFromCart = (id) => {
    const updatedCart =
      cartItems.filter(
        (item) => item._id !== id
      );

    setCartItems(updatedCart);

    toast.error(
      "Product removed from cart"
    );
  };

  // Increase Quantity
  const increaseQty = (id) => {
    const updatedCart =
      cartItems.map((item) =>
        item._id === id
          ? {
              ...item,
              quantity:
                item.quantity + 1,
            }
          : item
      );

    setCartItems(updatedCart);

    toast.success(
      "Quantity increased"
    );
  };

  // Decrease Quantity
  const decreaseQty = (id) => {
    const updatedCart =
      cartItems.map((item) =>
        item._id === id &&
        item.quantity > 1
          ? {
              ...item,
              quantity:
                item.quantity - 1,
            }
          : item
      );

    setCartItems(updatedCart);

    toast.info(
      "Quantity decreased"
    );
  };

  // Clear Cart
  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem(
      "cart"
    );

    toast.success("Cart cleared");
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        buyNow,
        removeFromCart,
        increaseQty,
        decreaseQty,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;