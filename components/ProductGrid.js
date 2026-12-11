import { useLayoutEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { img, money } from "../lib/storefront";
import Icon from "./Icon";

export default function ProductGrid({ items, reduceMotion, fav, heart, openCake, add, previewRows = false }) {
  const grid = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const [columns, setColumns] = useState(4);
  const [previewHeight, setPreviewHeight] = useState(null);
  const [fullHeight, setFullHeight] = useState(null);

  useLayoutEffect(() => {
    if (!previewRows) return;
    const element = grid.current;
    function update() {
      const count = getComputedStyle(element).gridTemplateColumns.split(" ").length;
      setColumns(count);
      setFullHeight(element.offsetHeight);
      const thirdRow = element.children[count * 2];
      setPreviewHeight(thirdRow ? thirdRow.offsetTop - element.offsetTop + thirdRow.offsetHeight * 0.3 : null);
    }
    const observer = new ResizeObserver(update);
    observer.observe(element);
    update();
    return () => observer.disconnect();
  }, [previewRows, items.length, expanded]);

  const hasMore = previewRows && items.length > columns * 2;
  const collapsed = hasMore && !expanded;
  return (
    <>
      <motion.div className={collapsed && previewHeight ? "product-preview" : undefined} initial={false} animate={{ height: hasMore && previewHeight && fullHeight ? (expanded ? fullHeight : previewHeight) : "auto" }} transition={{ duration: reduceMotion ? 0 : 0.45, ease: "easeInOut" }} style={{ overflow: hasMore ? "hidden" : undefined }}>
      <div className="grid" ref={grid}>
        {items.map((p, index) => (
          <motion.article
            key={p[0]}
            className="cake-card"
            inert={collapsed && index >= columns * 2 ? true : undefined}
            whileHover={reduceMotion ? undefined : { y: -4 }}
            transition={{ duration: 0.18 }}
          >
            <div className="photo">
              <a
                href={"#cake/" + p[0]}
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    openCake(p[0]);
                  }
                }}
              >
                <img loading="lazy" alt={p[1]} src={img(p[0])} />
              </a>
              <button
                className={"heart " + (fav.includes(p[0]) ? "liked" : "")}
                aria-label={"Favourite " + p[1]}
                aria-pressed={fav.includes(p[0])}
                onClick={() => heart(p[0])}
              >
                ♥
              </button>
              <button className="quick" onClick={() => openCake(p[0])}>
                Quick View
              </button>
            </div>
            <div className="cake-card-content"><a
              href={"#cake/" + p[0]}
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                  e.preventDefault();
                  openCake(p[0]);
                }
              }}
            >
              {p[1]}
            </a>
            <p>{p[3]}</p>
            <button type="button" className="cake-card-more" onClick={() => openCake(p[0])}>View details</button>
            <strong className="cake-card-price">{money(p[2])} <span>· 1 kg</span></strong>
            <button type="button" className="cake-card-add" onClick={() => openCake(p[0])}><Icon name="bag" /> Add to Cart</button></div>
          </motion.article>
        ))}
      </div>
      </motion.div>
      {hasMore && <div className="product-preview-actions"><button type="button" className="btn" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? "View less ↑" : "View more ↓"}</button></div>}
    </>
  );
}
