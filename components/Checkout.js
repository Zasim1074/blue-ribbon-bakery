import { sizes } from "../data/site";
import { money, demoChat } from "../lib/storefront";

export default function Checkout({ count, activeSection, pickup, P, cart, product, total, O, nav }) {
  return (
        <section
          id="Checkout"
          hidden={!count || activeSection !== "Checkout"}
          className="band narrow"
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const fulfilment = pickup
                ? "Store pickup · Daryaganj, Old Delhi"
                : "Home delivery";
              const details = cart.map(
                (item) =>
                  sizes[item.size] +
                  " " +
                  product(item.id)[1] +
                  " × " +
                  item.qty +
                  " · " +
                  money(item.price * item.qty) +
                  (item.note ? " · Cake message: " + item.note : ""),
              );
              O({
                total,
                items: [...cart],
                fulfilment,
                chat: demoChat(
                  [
                    ...details,
                    "Estimated total: " + money(total),
                    fulfilment,
                  ].join("\n"),
                ),
              });
              nav("OrderPreview");
            }}
          >
            <h1>Demo checkout</h1>
            <p>
              Preview your request and open it in WhatsApp. The bakery must
              confirm availability before you have an order.
            </p>
            <fieldset aria-label="Delivery method">
              {["Home delivery", "Store pickup (Daryaganj, Old Delhi)"].map(
                (name, i) => (
                  <label key={name}>
                    <input
                      type="radio"
                      name="delivery"
                      checked={pickup === Boolean(i)}
                      onChange={() => P(Boolean(i))}
                    />
                    {name}
                  </label>
                ),
              )}
            </fieldset>
            <button className="btn">
              Preview order request · {money(total)}
            </button>
          </form>
        </section>
  );
}
