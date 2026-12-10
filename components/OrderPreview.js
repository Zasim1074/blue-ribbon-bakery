import { sizes } from "../data/site";
import { img, money } from "../lib/storefront";

export default function OrderPreview({ order, activeSection, product }) {
  return (
    <>
        {order && activeSection === "OrderPreview" && (
          <section id="OrderPreview" className="narrow">
            <h1>Your demo order request</h1>
            <p>{order.fulfilment}</p>
            {order.items.map((item) => (
              <div className="line" key={item.key}>
                <img src={img(item.id)} alt="" />
                <div>
                  <b>{product(item.id)[1]}</b>
                  <small>
                    {sizes[item.size]} × {item.qty}
                  </small>
                  {item.note && <p>Cake message · {item.note}</p>}
                </div>
                <b>{money(item.price * item.qty)}</b>
              </div>
            ))}
            <h2>Estimated total　{money(order.total)}</h2>
            <p>
              Open the draft in a test chat to see what the bakery would
              receive.
            </p>
            <a className="btn" href={order.chat}>
              Open request in WhatsApp →
            </a>{" "}
            <a href="#Cart">Edit cart</a>
          </section>
        )}
    </>
  );
}
