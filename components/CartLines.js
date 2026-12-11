import { sizes } from "../data/site";
import { img, money } from "../lib/storefront";
import Step from "./Step";

export default function CartLines({ cart, C, count, product, editCake }) {
  return (
    <>
      {cart.map((l) => (
        <div className="line" key={l.key}>
          <img alt="" src={img(l.id)} />
          <div>
            <b>{product(l.id)?.[1]}</b>
            <small>
              {sizes[l.size]} {l.note} <button type="button" className="cart-edit" onClick={() => editCake(l)} aria-label={`Edit ${product(l.id)?.[1]}`}>Edit</button>
            </small>
            <Step
              value={l.qty}
              onChange={(qty) =>
                C(cart.map((x) => (x.key === l.key ? { ...x, qty } : x)))
              }
            />
          </div>
          <b>{money(l.price * l.qty)}</b>
          <button
            aria-label="Remove item"
            onClick={() => C(cart.filter((x) => x.key !== l.key))}
          >
            ×
          </button>
        </div>
      ))}
      {!count && <p>Your cart is empty.</p>}
    </>
  );
}
