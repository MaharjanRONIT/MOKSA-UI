const _jsxFileName = "";
import { jsxDEV as _jsxDEV } from "react/jsx-dev-runtime";
import { useState } from "react";
import PageShell from "@/components/layout/PageShell";
import ProductGrid from "@/components/product/ProductGrid";
import { products } from "@/data/products";

const categories = ["All", "Tops", "Outerwear", "Knitwear"];

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return _jsxDEV(
    PageShell,
    {
      children: _jsxDEV(
        "div",
        {
          className: "section-padding pt-8 md:pt-12",
          children: [
            _jsxDEV(
              "h1",
              {
                className:
                  "font-heading text-3xl md:text-4xl tracking-[0.1em] font-light",
                children: "Collection",
              },
              void 0,
              false,
              { fileName: _jsxFileName, lineNumber: 16 },
              this,
            ),
            _jsxDEV(
              "div",
              { className: "h-px bg-border mt-4 mb-6" },
              void 0,
              false,
              { fileName: _jsxFileName, lineNumber: 17 },
              this,
            ),
            /* Filter bar */
            _jsxDEV(
              "div",
              {
                className: "flex flex-wrap items-center gap-6 mb-12",
                children: [
                  categories.map((cat) =>
                    _jsxDEV(
                      "button",
                      {
                        onClick: () => setActiveCategory(cat),
                        className: `text-[11px] tracking-[0.2em] uppercase transition-colors ${
                          activeCategory === cat
                            ? "text-foreground"
                            : "text-muted-foreground hover:text-foreground"
                        }`,
                        children: cat,
                      },
                      cat,
                      false,
                      { fileName: _jsxFileName, lineNumber: 22 },
                      this,
                    ),
                  ),
                  _jsxDEV(
                    "div",
                    { className: "h-4 w-px bg-border hidden md:block" },
                    void 0,
                    false,
                    { fileName: _jsxFileName, lineNumber: 32 },
                    this,
                  ),
                  _jsxDEV(
                    "span",
                    {
                      className:
                        "text-[10px] tracking-[0.15em] uppercase text-muted-foreground",
                      children: [
                        filtered.length,
                        " ",
                        filtered.length === 1 ? "piece" : "pieces",
                      ],
                    },
                    void 0,
                    true,
                    { fileName: _jsxFileName, lineNumber: 33 },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              { fileName: _jsxFileName, lineNumber: 20 },
              this,
            ),
            /* Product grid */
            _jsxDEV(
              "div",
              {
                className: "pb-20 md:pb-32",
                children: _jsxDEV(
                  ProductGrid,
                  { products: filtered, columns: 3 },
                  void 0,
                  false,
                  { fileName: _jsxFileName, lineNumber: 40 },
                  this,
                ),
              },
              void 0,
              false,
              { fileName: _jsxFileName, lineNumber: 39 },
              this,
            ),
          ],
        },
        void 0,
        true,
        { fileName: _jsxFileName, lineNumber: 15 },
        this,
      ),
    },
    void 0,
    false,
    { fileName: _jsxFileName, lineNumber: 14 },
    this,
  );
};

export default Shop;
