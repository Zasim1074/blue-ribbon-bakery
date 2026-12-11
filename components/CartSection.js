import { money } from "../lib/storefront";

export default function CartSection({ count, activeSection, lines, coupon, K, total, nav, checkout }) {
  if (activeSection !== "Cart" && activeSection !== "Checkout") return null;
  return (
        <section
          id={activeSection}
          className="band narrow"
        >
          {activeSection === "Checkout" && count ? checkout : <>
          <h2>Your Cart</h2>
          {lines}
          {count > 0 && (
            <>
              <form
                className="cart-coupon"
                onSubmit={(e) => {
                  e.preventDefault();
                  K("This coupon is unavailable.");
                }}
              >
                <label htmlFor="coupon-code">Coupon code</label>
                <div className="cart-coupon-field"><input id="coupon-code" required /><button type="submit">Apply</button></div>
                <p className="cart-coupon-message" role="status">{coupon}</p>
              </form>
              <h2 className="cart-total">Total <span className="cart-total-amount">{money(total)}</span></h2>
              <p>
                Checkout prepares an enquiry. No order is placed or payment
                taken.
              </p>
              <div className="cart-actions"><a className="btn light" href="/#Cakes">← View menu</a><button className="btn" onClick={() => nav("Checkout")}>
                Checkout →
              </button>
              </div>
            </>
          )}
          </>}
        </section>
  );
}
