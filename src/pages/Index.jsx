const _jsxFileName = "";
import { jsxDEV as _jsxDEV } from "react/jsx-dev-runtime";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import PageShell from "@/components/layout/PageShell";
import Section from "@/components/layout/Section";
import ProductGrid from "@/components/product/ProductGrid";
import TextButton from "@/components/common/TextButton";
import { products } from "@/data/products";
import heroImage from "@/assets/hero.jpg";
import campaignImage from "@/assets/campaign.jpg";
import product24 from "@/assets/product-24.jpg";
import product25 from "@/assets/product-25.jpg";

const featured = products.slice(0, 3);
const newArrivals = products.filter((p) => p.isNew);

const Index = () =>
  _jsxDEV(
    PageShell,
    {
      children: [
        /* Hero */
        _jsxDEV(
          "section",
          {
            className: "relative h-screen -mt-20",
            children: [
              _jsxDEV(
                "img",
                {
                  src: product24,
                  alt: "Moksa New Season",
                  className: "absolute inset-0 w-full h-full object-cover",
                  width: 1920,
                  height: 1280,
                },
                void 0,
                false,
                { fileName: _jsxFileName, lineNumber: 18 },
                this,
              ),
              _jsxDEV(
                "div",
                { className: "absolute inset-0 bg-foreground/10" },
                void 0,
                false,
                { fileName: _jsxFileName, lineNumber: 19 },
                this,
              ),
              _jsxDEV(
                motion.div,
                {
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 1, delay: 0.3 },
                  className:
                    "relative h-full flex flex-col items-center justify-end pb-20 md:pb-28",
                  style: { color: "hsl(var(--background))" },
                  children: [
                    _jsxDEV(
                      "h1",
                      {
                        className:
                          "font-heading text-4xl md:text-6xl lg:text-7xl tracking-[0.15em] font-light",
                        children: "New Season",
                      },
                      void 0,
                      false,
                      { fileName: _jsxFileName, lineNumber: 27 },
                      this,
                    ),
                    _jsxDEV(
                      Link,
                      {
                        to: "/shop",
                        className:
                          "mt-6 text-[11px] tracking-[0.3em] uppercase pb-1 hover:opacity-70 transition-opacity",
                        style: {
                          borderBottom:
                            "1px solid hsl(var(--background) / 0.5)",
                          color: "hsl(var(--background))",
                        },
                        children: "Explore Collection →",
                      },
                      void 0,
                      false,
                      { fileName: _jsxFileName, lineNumber: 30 },
                      this,
                    ),
                  ],
                },
                void 0,
                true,
                { fileName: _jsxFileName, lineNumber: 20 },
                this,
              ),
            ],
          },
          void 0,
          true,
          { fileName: _jsxFileName, lineNumber: 17 },
          this,
        ),
        /* Featured */
        _jsxDEV(
          Section,
          {
            children: [
              _jsxDEV(
                "div",
                {
                  className: "flex justify-between items-end mb-12",
                  children: [
                    _jsxDEV(
                      "h2",
                      {
                        className:
                          "font-heading text-2xl md:text-3xl tracking-[0.1em] font-light",
                        children: "Featured",
                      },
                      void 0,
                      false,
                      { fileName: _jsxFileName, lineNumber: 43 },
                      this,
                    ),
                    _jsxDEV(
                      TextButton,
                      { to: "/shop", children: "View All →" },
                      void 0,
                      false,
                      { fileName: _jsxFileName, lineNumber: 44 },
                      this,
                    ),
                  ],
                },
                void 0,
                true,
                { fileName: _jsxFileName, lineNumber: 42 },
                this,
              ),
              _jsxDEV(
                ProductGrid,
                { products: featured, columns: 3 },
                void 0,
                false,
                { fileName: _jsxFileName, lineNumber: 46 },
                this,
              ),
            ],
          },
          void 0,
          true,
          { fileName: _jsxFileName, lineNumber: 41 },
          this,
        ),
        /* Brand Statement */
        _jsxDEV(
          Section,
          {
            centered: true,
            children: _jsxDEV(
              motion.div,
              {
                initial: { opacity: 0 },
                whileInView: { opacity: 1 },
                viewport: { once: true },
                transition: { duration: 1.2 },
                className: "max-w-3xl mx-auto",
                children: [
                  _jsxDEV(
                    "p",
                    {
                      className:
                        "font-heading text-2xl md:text-4xl leading-relaxed font-light tracking-wide italic",
                      children:
                        '"We believe in the beauty of restraint — in garments that speak through quality, not volume. Each piece is an invitation to slow down."',
                    },
                    void 0,
                    false,
                    { fileName: _jsxFileName, lineNumber: 58 },
                    this,
                  ),
                  _jsxDEV(
                    "span",
                    {
                      className:
                        "block mt-8 text-[10px] tracking-[0.3em] uppercase text-muted-foreground",
                      children: "— Moksa Philosophy",
                    },
                    void 0,
                    false,
                    { fileName: _jsxFileName, lineNumber: 61 },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              { fileName: _jsxFileName, lineNumber: 51 },
              this,
            ),
          },
          void 0,
          false,
          { fileName: _jsxFileName, lineNumber: 50 },
          this,
        ),
        /* Campaign Banner */
        _jsxDEV(
          "section",
          {
            className: "relative h-[60vh] md:h-[80vh]",
            children: [
              _jsxDEV(
                "img",
                {
                  src: product25,
                  alt: "Moksa Campaign",
                  loading: "lazy",
                  className: "absolute inset-0 w-full h-full object-cover",
                  width: 1920,
                  height: 1280,
                },
                void 0,
                false,
                { fileName: _jsxFileName, lineNumber: 69 },
                this,
              ),
              _jsxDEV(
                "div",
                { className: "absolute inset-0 bg-foreground/5" },
                void 0,
                false,
                { fileName: _jsxFileName, lineNumber: 70 },
                this,
              ),
              _jsxDEV(
                "div",
                {
                  className:
                    "relative h-full flex items-end section-padding pb-12 md:pb-20",
                  children: _jsxDEV(
                    "div",
                    {
                      children: [
                        _jsxDEV(
                          "p",
                          {
                            className:
                              "text-[10px] tracking-[0.3em] uppercase mb-2",
                            style: { color: "hsl(var(--background))" },
                            children: "Spring / Summer 2026",
                          },
                          void 0,
                          false,
                          { fileName: _jsxFileName, lineNumber: 73 },
                          this,
                        ),
                        _jsxDEV(
                          Link,
                          {
                            to: "/shop",
                            className:
                              "text-[11px] tracking-[0.25em] uppercase pb-0.5 hover:opacity-70 transition-opacity",
                            style: {
                              borderBottom:
                                "1px solid hsl(var(--background) / 0.4)",
                              color: "hsl(var(--background))",
                            },
                            children: "Discover →",
                          },
                          void 0,
                          false,
                          { fileName: _jsxFileName, lineNumber: 76 },
                          this,
                        ),
                      ],
                    },
                    void 0,
                    true,
                    { fileName: _jsxFileName, lineNumber: 72 },
                    this,
                  ),
                },
                void 0,
                false,
                { fileName: _jsxFileName, lineNumber: 71 },
                this,
              ),
            ],
          },
          void 0,
          true,
          { fileName: _jsxFileName, lineNumber: 68 },
          this,
        ),
        /* New Arrivals */
        _jsxDEV(
          Section,
          {
            children: [
              _jsxDEV(
                "div",
                {
                  className: "flex justify-between items-end mb-12",
                  children: [
                    _jsxDEV(
                      "h2",
                      {
                        className:
                          "font-heading text-2xl md:text-3xl tracking-[0.1em] font-light",
                        children: "New Arrivals",
                      },
                      void 0,
                      false,
                      { fileName: _jsxFileName, lineNumber: 90 },
                      this,
                    ),
                    _jsxDEV(
                      TextButton,
                      { to: "/shop", children: "View All →" },
                      void 0,
                      false,
                      { fileName: _jsxFileName, lineNumber: 91 },
                      this,
                    ),
                  ],
                },
                void 0,
                true,
                { fileName: _jsxFileName, lineNumber: 89 },
                this,
              ),
              _jsxDEV(
                ProductGrid,
                { products: newArrivals, columns: 4 },
                void 0,
                false,
                { fileName: _jsxFileName, lineNumber: 93 },
                this,
              ),
            ],
          },
          void 0,
          true,
          { fileName: _jsxFileName, lineNumber: 88 },
          this,
        ),
      ],
    },
    void 0,
    true,
    { fileName: _jsxFileName, lineNumber: 15 },
    this,
  );

export default Index;
