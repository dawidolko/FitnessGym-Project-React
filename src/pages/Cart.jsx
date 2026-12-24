/* The example basket. The last step says openly that there is no order. */
import { useState } from "react";
import { Link } from "react-router-dom";
import { money, productOf } from "../data/products";
import { MAX_QUANTITY, useCart } from "../lib/cart";
import { Stepper } from "../ui/Fields";
import Icon from "../ui/Icon";
import PageHead from "../ui/PageHead";

export default function Cart() {
  const { cart, count, price, set, clear } = useCart();
  const [asked, setAsked] = useState(false);
  const rows = Object.keys(cart).map(productOf);
  return (
    <>
      <PageHead title="Your cart" lead="The basket of the example shop. It stays on this device." trail={[["/shop/", "Shop"]]} court="corner" />
      <div className="wrap cart">
        {rows.length ? (
          <>
            <ul className="cart__rows">
              {rows.map((product) => (
                <li key={product.id}>
                  <img src={product.img} width="400" height="400" alt="" />
                  <div>
                    <h2>{product.name}</h2>
                    <p>
                      {product.grams} g, {money(product.price)} each
                    </p>
                  </div>
                  <Stepper small hideLabel label={`Quantity of ${product.name}`} value={cart[product.id]} onChange={(value) => set(product.id, value)} min={0} max={MAX_QUANTITY} />
                  <strong>{money(product.price * cart[product.id])}</strong>
                  <button type="button" className="icon-button" aria-label={`Remove ${product.name}`} onClick={() => set(product.id, 0)}>
                    <Icon name="trash" />
                  </button>
                </li>
              ))}
            </ul>
            <section className="cart__sum" aria-labelledby="cart-sum">
              <h2 id="cart-sum">Total</h2>
              <p className="cart__price">{money(price)}</p>
              <p>
                {count} {count === 1 ? "item" : "items"}
              </p>
              <button type="button" className="button button--main" onClick={() => setAsked(true)}>
                Check out
              </button>
              <button type="button" className="button button--line" onClick={clear}>
                Empty the cart
              </button>
              <div role="status">{asked && <p className="cart__answer">This is where an order would start. FitnessGym is a demonstration, so nothing is sold and nothing was sent.</p>}</div>
            </section>
          </>
        ) : (
          <div className="cart__empty">
            <h2>The cart is empty</h2>
            <p>Put something from the example shelf in it to see how it works.</p>
            <Link to="/shop/" className="button button--main">
              Go to the shop
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
