const _jsxFileName = "";
import { jsxDEV as _jsxDEV } from "react/jsx-dev-runtime";
import { motion } from "framer-motion";
import PageShell from "@/components/layout/PageShell";
import Section from "@/components/layout/Section";
import Divider from "@/components/common/Divider";
import aboutHero from "@/assets/about-hero.jpg";
import campaignImage from "@/assets/campaign.jpg";
import product1 from "@/assets/product-1.jpg";
import product25 from "@/assets/product-25.jpg";
import product10 from "@/assets/product-10.jpg";

const values = [
  { word: "Craft", desc: "Designed to last a lifetime" },
  { word: "Longevity", desc: "Beyond seasonal trends" },
  { word: "Silence", desc: "Luxury that speaks softly" },
];

const About = () =>
  _jsxDEV(
    PageShell,
    {
      children: [
        /* Hero */
        _jsxDEV(
          "section",
          {
            className: "relative h-[70vh] md:h-[85vh] -mt-20",
            children: [
              _jsxDEV(
                "img",
                {
                  src: aboutHero,
                  alt: "Moksa Atelier",
                  className: "absolute inset-0 w-full h-full object-cover",
                  width: 1920,
                  height: 1080,
                },
                void 0,
                false,
                { fileName: _jsxFileName, lineNumber: 19 },
                this,
              ),
              _jsxDEV(
                "div",
                { className: "absolute inset-0 bg-foreground/20" },
                void 0,
                false,
                { fileName: _jsxFileName, lineNumber: 20 },
                this,
              ),
              _jsxDEV(
                "div",
                {
                  className: "relative h-full flex items-center justify-center",
                  children: _jsxDEV(
                    motion.h1,
                    {
                      initial: { opacity: 0 },
                      animate: { opacity: 0.9 },
                      transition: { duration: 1.5 },
                      className:
                        "font-heading text-6xl md:text-8xl lg:text-9xl tracking-[0.2em] font-light",
                      style: { color: "hsl(var(--background))" },
                      children: "Moksa",
                    },
                    void 0,
                    false,
                    { fileName: _jsxFileName, lineNumber: 22 },
                    this,
                  ),
                },
                void 0,
                false,
                { fileName: _jsxFileName, lineNumber: 21 },
                this,
              ),
            ],
          },
          void 0,
          true,
          { fileName: _jsxFileName, lineNumber: 18 },
          this,
        ),
        /* Brand Story */
        _jsxDEV(
          Section,
          {
            children: _jsxDEV(
              "div",
              {
                className:
                  "grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center",
                children: [
                  _jsxDEV(
                    "div",
                    {
                      className: "aspect-[3/4] overflow-hidden",
                      children: _jsxDEV(
                        "img",
                        {
                          src: product10,
                          alt: "Moksa Atelier",
                          loading: "lazy",
                          className: "w-full h-full object-cover",
                        },
                        void 0,
                        false,
                        { fileName: _jsxFileName, lineNumber: 38 },
                        this,
                      ),
                    },
                    void 0,
                    false,
                    { fileName: _jsxFileName, lineNumber: 37 },
                    this,
                  ),
                  _jsxDEV(
                    "div",
                    {
                      children: [
                        _jsxDEV(
                          "p",
                          {
                            className:
                              "font-heading text-2xl md:text-3xl leading-relaxed font-light italic mb-8",
                            children:
                              '"True luxury is not about excess — it is the discipline of reduction, the confidence of less."',
                          },
                          void 0,
                          false,
                          { fileName: _jsxFileName, lineNumber: 41 },
                          this,
                        ),
                        _jsxDEV(
                          "p",
                          {
                            className:
                              "text-sm leading-relaxed text-muted-foreground font-light mb-6",
                            children:
                              "Moksa was founded on the belief that clothing should transcend seasons. We design for the moments between — the quiet mornings, the unhurried evenings, the spaces where life actually happens.",
                          },
                          void 0,
                          false,
                          { fileName: _jsxFileName, lineNumber: 44 },
                          this,
                        ),
                        _jsxDEV(
                          "p",
                          {
                            className:
                              "text-sm leading-relaxed text-muted-foreground font-light",
                            children:
                              "Every piece begins with a single question: will this matter in ten years? Our fabrics are sourced from the finest mills in Italy and Japan. Our patterns are refined over months, not weeks. The result is clothing that earns its place in your wardrobe — and stays.",
                          },
                          void 0,
                          false,
                          { fileName: _jsxFileName, lineNumber: 47 },
                          this,
                        ),
                      ],
                    },
                    void 0,
                    true,
                    { fileName: _jsxFileName, lineNumber: 40 },
                    this,
                  ),
                ],
              },
              void 0,
              true,
              { fileName: _jsxFileName, lineNumber: 36 },
              this,
            ),
          },
          void 0,
          false,
          { fileName: _jsxFileName, lineNumber: 35 },
          this,
        ),
        _jsxDEV(
          "div",
          {
            className: "section-padding",
            children: _jsxDEV(
              Divider,
              {},
              void 0,
              false,
              { fileName: _jsxFileName, lineNumber: 54 },
              this,
            ),
          },
          void 0,
          false,
          { fileName: _jsxFileName, lineNumber: 54 },
          this,
        ),
        /* Values */
        _jsxDEV(
          Section,
          {
            centered: true,
            children: _jsxDEV(
              "div",
              {
                className: "grid grid-cols-1 md:grid-cols-3 gap-12",
                children: values.map((v) =>
                  _jsxDEV(
                    motion.div,
                    {
                      initial: { opacity: 0, y: 10 },
                      whileInView: { opacity: 1, y: 0 },
                      viewport: { once: true },
                      transition: { duration: 0.8 },
                      children: [
                        _jsxDEV(
                          "h3",
                          {
                            className:
                              "font-heading text-2xl tracking-[0.2em] uppercase font-light",
                            children: v.word,
                          },
                          void 0,
                          false,
                          { fileName: _jsxFileName, lineNumber: 67 },
                          this,
                        ),
                        _jsxDEV(
                          "p",
                          {
                            className:
                              "text-xs text-muted-foreground mt-3 tracking-wide",
                            children: v.desc,
                          },
                          void 0,
                          false,
                          { fileName: _jsxFileName, lineNumber: 68 },
                          this,
                        ),
                      ],
                    },
                    v.word,
                    true,
                    { fileName: _jsxFileName, lineNumber: 60 },
                    this,
                  ),
                ),
              },
              void 0,
              false,
              { fileName: _jsxFileName, lineNumber: 58 },
              this,
            ),
          },
          void 0,
          false,
          { fileName: _jsxFileName, lineNumber: 57 },
          this,
        ),
        /* Full-width image */
        _jsxDEV(
          "section",
          {
            className: "relative h-[50vh] md:h-[70vh]",
            children: _jsxDEV(
              "img",
              {
                src: product25,
                alt: "Behind the scenes",
                loading: "lazy",
                className: "absolute inset-0 w-full h-full object-cover",
                width: 1920,
                height: 1280,
              },
              void 0,
              false,
              { fileName: _jsxFileName, lineNumber: 76 },
              this,
            ),
          },
          void 0,
          false,
          { fileName: _jsxFileName, lineNumber: 75 },
          this,
        ),
        /* Closing Quote */
        _jsxDEV(
          "section",
          {
            className: "section-padding py-24 md:py-40 text-center",
            children: _jsxDEV(
              "p",
              {
                className:
                  "font-heading text-2xl md:text-3xl italic font-light tracking-wide max-w-2xl mx-auto leading-relaxed",
                children: '"In a world of noise, we choose to whisper."',
              },
              void 0,
              false,
              { fileName: _jsxFileName, lineNumber: 81 },
              this,
            ),
          },
          void 0,
          false,
          { fileName: _jsxFileName, lineNumber: 80 },
          this,
        ),
      ],
    },
    void 0,
    true,
    { fileName: _jsxFileName, lineNumber: 16 },
    this,
  );

export default About;
