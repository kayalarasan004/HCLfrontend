import { createContext, useEffect, useState } from "react";

const CartContext = createContext(null);
const CART_STORAGE_KEY = "food-order-cart";

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({
    restaurantId: null,
    restaurantName: "",
    items: []
  });

  useEffect(() => {
    const storedCart = localStorage.getItem(CART_STORAGE_KEY);
    if (storedCart) {
      setCart(JSON.parse(storedCart));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const addItem = (restaurant, menuItem) => {
    if (cart.restaurantId && cart.restaurantId !== restaurant.id) {
      return {
        success: false,
        message: "You can order from one restaurant at a time. Clear your cart first."
      };
    }

    const existingItem = cart.items.find((item) => item.id === menuItem.id);
    const updatedItems = existingItem
      ? cart.items.map((item) =>
          item.id === menuItem.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      : [...cart.items, { ...menuItem, quantity: 1 }];

    setCart({
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      items: updatedItems
    });

    return { success: true, message: `${menuItem.name} added to cart` };
  };

  const updateQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      removeItem(itemId);
      return;
    }

    const updatedItems = cart.items.map((item) =>
      item.id === itemId ? { ...item, quantity } : item
    );

    setCart({ ...cart, items: updatedItems });
  };

  const removeItem = (itemId) => {
    const updatedItems = cart.items.filter((item) => item.id !== itemId);
    if (updatedItems.length === 0) {
      clearCart();
      return;
    }
    setCart({ ...cart, items: updatedItems });
  };

  const clearCart = () => {
    setCart({
      restaurantId: null,
      restaurantName: "",
      items: []
    });
  };

  const totalItems = cart.items.reduce((total, item) => total + item.quantity, 0);
  const totalAmount = cart.items.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0
  );

  const value = {
    cart,
    totalItems,
    totalAmount,
    addItem,
    updateQuantity,
    removeItem,
    clearCart
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export default CartContext;
