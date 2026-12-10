import { sizes } from "../data/site";
import { img, money } from "../lib/storefront";
import Step from "./Step";

export default function StoreDialog({ dialog, modal, current, M, count, lines, total, nav, view, setView, fav, selected, heart, size, S, qty, Q, note, N, add, wa }) {
  return (
      <dialog
        ref={dialog}
        aria-label={modal === "cart" ? "Your cart" : current[1]}
        className={modal === "cart" ? "drawer" : "product-dialog"}
        onCancel={() => M("")}
        onClick={(e) => {
          if (e.target === dialog.current) M("");
        }}
      >
        <div>
          <button className="close" aria-label="Close" onClick={() => M("")}>
            ×
          </button>
          {modal === "cart" ? (
            <>
              <h2>Your Cart ({count})</h2>
              {lines}
              <h3>Subtotal　{money(total)}</h3>
              <button className="btn" onClick={() => nav("Cart")}>
                View Cart →
              </button>
            </>
          ) : (
            modal === "product" && (
              <section id="Product" className="product-sheet">
                    <div className="product-heading">
                      <h1>{current[1]}</h1>
                      <button
                        aria-label="Save selected cake"
                        aria-pressed={fav.includes(selected)}
                        onClick={() => heart(selected)}
                      >
                        {fav.includes(selected) ? "♥" : "♡"}
                      </button>
                    </div>
                <p className="product-description">{current[3]}</p>
                <div className="detail">
                  <div className="gallery">
                    <div className="gallery-tabs">
                      {["Whole cake", "Overhead view", "Frosting detail"].map(
                        (label, i) => (
                          <button
                            key={label}
                            aria-label={label}
                            aria-pressed={view === i}
                            onClick={() => setView(i)}
                          >
                            <img
                              className={i === 2 ? "crop crop-2" : "crop"}
                              src={img(
                                current[0] + (i === 1 ? "-overhead" : ""),
                              )}
                              alt=""
                            />
                          </button>
                        ),
                      )}
                    </div>
                    <div className="gallery-main">
                      <img
                        className={view === 2 ? "crop crop-2" : "crop"}
                        src={img(current[0] + (view === 1 ? "-overhead" : ""))}
                        alt={
                          current[1] +
                          " · " +
                          ["whole cake", "overhead view", "frosting detail"][
                            view
                          ]
                        }
                      />
                    </div>
                  </div>
                  <section>
                    <h2>{money(Math.round((current[2] * (size + 1)) / 2))}</h2>
                    <h3>Size</h3>
                    {sizes.map((s, i) => (
                      <button
                        key={s}
                        className={size === i ? "btn" : "light btn"}
                        onClick={() => S(i)}
                      >
                        {s}
                      </button>
                    ))}
                    <h3>Quantity</h3>
                    <Step value={qty} onChange={Q} />
                    <label>
                      Personal Note (Optional)
                      <textarea
                        maxLength={60}
                        value={note}
                        onChange={(e) => N(e.target.value)}
                        placeholder="Add a message on the cake"
                      />
                      <small className="counter">{note.length} / 60</small>
                    </label>
                  </section>
                </div>
                    <div className="product-actions">
                    <button
                      className="btn"
                      onClick={() => add(current, size, qty, note)}
                    >
                      Add to Cart
                    </button>{" "}
                    {wa ? <a
                      className="btn light"
                      href={
                        wa +
                        encodeURIComponent(
                          current[1] +
                            " · " +
                            sizes[size] +
                            " × " +
                            qty +
                            " " +
                            note,
                        )
                      }
                    >
                      <svg className="whatsapp-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.8a8 8 0 0 1-11.8 7L4 20l1.2-4.2A8 8 0 1 1 20 11.8Z"/><path d="M9 8.2c.3-.3.7-.2.9.2l.6 1.3c.1.3 0 .5-.3.8l-.4.4c.5 1 1.3 1.8 2.3 2.3l.5-.5c.2-.2.5-.3.8-.1l1.2.6c.4.2.5.5.3.9-.3.6-1 1-1.7 1-2.8-.3-5.5-3-5.8-5.8 0-.5.2-.9.6-1.1Z"/></svg>
                      Order on WhatsApp
                    </a> : <button className="btn light" disabled>WhatsApp number unavailable</button>}
                    </div>
              </section>
            )
          )}
        </div>
      </dialog>
  );
}
