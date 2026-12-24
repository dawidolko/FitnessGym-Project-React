/* The example basket of the shop: product id to quantity, kept on the device under the key the site always used. */
import { createContext, useContext, useMemo } from "react";
import { productOf } from "../data/products";
import { useStored } from "./useStored";

const CartContext = createContext(null);
export const MAX_QUANTITY = 20;

export function readCart(value) {
  const out = {};
  if (!value || typeof value !== "object") return out;
  for (const [id, count] of Object.entries(value)) {
    const whole = Math.min(MAX_QUANTITY, Math.floor(Number(count)));
    if (productOf(id) && whole > 0) out[id] = whole;
  }
  return out;
}

export function cartTotals(cart) {
  return Object.entries(cart).reduce((sum, [id, count]) => ({ count: sum.count + count, price: sum.price + count * productOf(id).price }), { count: 0, price: 0 });
}

export function CartProvider({ children }) {
  const [cart, setCart] = useStored("cart", {}, readCart);
  const value = useMemo(
    () => ({
      cart,
      ...cartTotals(cart),
      set: (id, count) => setCart((old) => readCart({ ...old, [id]: count })),
      clear: () => setCart({}),
    }),
    [cart, setCart],
  );
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
