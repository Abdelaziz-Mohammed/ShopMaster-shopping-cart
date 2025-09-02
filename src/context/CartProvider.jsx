import { useEffect, useMemo, useState } from "react";
import { CartContext } from "./CartContext";

function parsePrice(str) {
  if (!str) return 0;
  const cleaned = String(str).replace(/[^0-9.]/g, "");
  return parseFloat(cleaned) || 0;
}

export default function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cart") || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(items));
  }, [items]);

  function addToCart(product) {
    setItems((prev) => {
      const exists = prev.find((i) => i.product.id === product.id);
      if (exists) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { product, qty: 1 }];
    });
  }

  function removeFromCart(productId) {
    setItems((prev) => prev.filter((i) => i.product.id !== productId));
  }

  function changeQty(productId, qty) {
    if (qty <= 0) return removeFromCart(productId);
    setItems((prev) =>
      prev.map((i) => (i.product.id === productId ? { ...i, qty } : i))
    );
  }

  function clearCart() {
    setItems([]);
  }

  const count = useMemo(() => items.reduce((s, i) => s + i.qty, 0), [items]);
  const total = useMemo(
    () =>
      items.reduce(
        (s, i) =>
          s + parsePrice(i.product.salePrice || i.product.price) * i.qty,
        0
      ),
    [items]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        changeQty,
        clearCart,
        count,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
