/* Example shop: products by category with a basket on the device. */
import { useState } from "react";
import { Link } from "react-router-dom";
import { CATEGORIES, money, PRODUCTS } from "../data/products";
import { MAX_QUANTITY, useCart } from "../lib/cart";
import { Chips, Select, Stepper } from "../ui/Fields";
import Icon from "../ui/Icon";
import PageHead from "../ui/PageHead";

const SORTS = [
  { id: "", name: "As on the shelf" },
  { id: "price", name: "Lowest price" },
  { id: "kilo", name: "Lowest price per kilogram" },
];
const perKilo = (product) => (product.price / product.grams) * 1000;

export default function Shop() {
  const { cart, count, price, set } = useCart();
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");
  const list = PRODUCTS.filter((item) => !category || item.category === category);
  if (sort) list.sort((a, b) => (sort === "price" ? a.price - b.price : perKilo(a) - perKilo(b)));
  return (
    <>
      <PageHead title="Example supplement shop" lead="A working shelf and basket to try out. Names and prices are made up, nothing can be bought." court="key" />
      <div className="wrap shop">
        <div className="shop__filters">
          <Chips label="Category" value={category} onChange={setCategory} options={[{ id: "", name: "Everything" }, ...CATEGORIES.map((name) => ({ id: name, name }))]} />
          <Select label="Order" value={sort} onChange={setSort} options={SORTS} />
          <Link to="/cart/" className="button button--line">
            <Icon name="cart" />
            {count ? `Cart, ${money(price)}` : "Cart is empty"}
          </Link>
        </div>
        <ul className="shop__list">
          {list.map((product) => (
            <li key={product.id}>
              <img src={product.img} width="400" height="400" alt={`Tub of ${product.name}`} loading="lazy" />
              <h2>{product.name}</h2>
              <p>
                {product.grams} g, {money(perKilo(product))} per kg
              </p>
              <div className="shop__buy">
                <strong>{money(product.price)}</strong>
                {cart[product.id] ? (
                  <Stepper small hideLabel label={`Quantity of ${product.name}`} value={cart[product.id]} onChange={(value) => set(product.id, value)} min={0} max={MAX_QUANTITY} />
                ) : (
                  <button type="button" className="button button--quiet" onClick={() => set(product.id, 1)}>
                    <Icon name="plus" />
                    Add<span className="sr"> {product.name}</span>
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
        <p className="note">Food first: a supplement does not replace meals or training. Most people reach their protein with normal food, see the calorie calculator for how much that is.</p>
      </div>
    </>
  );
}
