// Draft sections retained for future storefront work; currently not rendered.
export default function DisabledSections() {
  return (
    <>
        {/* <section className="band">
          <div className="row">
            <h2>Our Favourites</h2>
            <a
              href="#Shop"
              onClick={() => {
                setCategory("All cakes");
                Y("");
              }}
            >
              View All →
            </a>
          </div>
          {cards(products.slice(0, 4))}
        </section> */}
        {/* <section id="Shop" className="band">
          <div className="row">
            <h2>Shop</h2>
            <select
              aria-label="Cake collection"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {["All cakes", ...Object.keys(categories)].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <label id="Search">
              Search cakes
              <input
                type="search"
                value={query}
                onChange={(e) => Y(e.target.value)}
                placeholder="Search by cake name"
              />
            </label>
          </div>
          <div className="shop-layout">
            <div className="shop-categories">
              {["All cakes", ...Object.keys(categories)].map((c) => (
                <button
                  key={c}
                  aria-pressed={category === c}
                  onClick={() => setCategory(c)}
                >
                  {c} ({categories[c]?.length || products.length})
                </button>
              ))}
            </div>
            <div>
              {(() => {
                const items = (
                  categories[category]
                    ? categories[category].map((i) => products[i])
                    : products
                ).filter((p) =>
                  p[1].toLowerCase().includes(query.trim().toLowerCase()),
                );
                return items.length ? cards(items) : <p>No matching cakes.</p>;
              })()}
            </div>
          </div>
        </section> */}


        {/* <section id="Instagram" className="band">
          <div className="row">
            <h2>From the Bakery</h2>
            <a href={instagram}>@blueribbonbakery7</a>
          </div>
          <div className="posts">
            {posts.map(([id, title, description]) => (
              <article key={id}>
                <a href={"https://www.instagram.com/p/" + id + "/"}>
                  <img
                    loading="lazy"
                    src={img(id)}
                    alt={title + " Instagram post"}
                  />
                  <h3>{title}</h3>
                </a>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section> */}

        {/* <section id="Custom" className="band" aria-labelledby="custom-title">
          <div className="cake-builder">
            <img
              className="builder-photo"
              loading="lazy"
              src={img("custom")}
              alt="Ivory celebration cake with blue and cream sugar flowers"
            />
            <form
              className="builder-form"
              onChange={() => T(false)}
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.currentTarget,
                  data = new FormData(form),
                  earliest = tomorrow();
                if (data.get("Date Required") < earliest) {
                  setMinDate(earliest);
                  form.elements.namedItem("Date Required").min = earliest;
                  form.reportValidity();
                  return;
                }
                const enquiry = Object.fromEntries(
                  [
                    "Occasion",
                    "Date Required",
                    "Size",
                    "Flavour",
                    "Finish",
                  ].map((field) => [field, data.get(field)]),
                );
                T(enquiry);
              }}
            >
              <div className="builder-intro">
                <h2 id="custom-title">Build your custom cake</h2>
                <p>Choose a date, size and finish to prepare your enquiry.</p>
              </div>
              <div className="builder-fields">
                {[
                  ["Occasion", ["Birthday", "Anniversary", "Wedding"]],
                  ["Date Required"],
                  ["Size", sizes],
                  ["Flavour", ["Chocolate", "Vanilla", "Red Velvet"]],
                  ["Finish", ["Fondant", "Buttercream"]],
                ].map(([label, options]) => (
                  <label key={label}>
                    {label}
                    {options ? (
                      <select name={label}>
                        {options.map((option) => (
                          <option key={option}>{option}</option>
                        ))}
                      </select>
                    ) : (
                      <input name={label} required type="date" min={minDate} />
                    )}
                  </label>
                ))}
              </div>
              <div className="builder-actions">
                <button className="btn">Preview cake enquiry →</button>
              </div>
              {quote && (
                <div className="builder-summary" role="status">
                  <h3>Your cake enquiry</h3>
                  <dl>
                    {Object.entries(quote).map(([label, value]) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <p>
                    Try the demo in a test chat. You can attach a design photo
                    in WhatsApp before sending.
                  </p>
                  <a
                    className="btn"
                    href={demoChat(
                      Object.entries(quote)
                        .map(([label, value]) => label + ": " + value)
                        .join("\n"),
                    )}
                  >
                    Open enquiry in WhatsApp →
                  </a>
                </div>
              )}
            </form>
          </div>
        </section> */}

    </>
  );
}
