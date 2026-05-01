const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime";import { useState } from "react";
import { useParams } from "react-router-dom";
import { Heart } from "lucide-react";
import PageShell from "@/components/layout/PageShell";
import ProductGrid from "@/components/product/ProductGrid";
import GhostButton from "@/components/common/GhostButton";
import TextButton from "@/components/common/TextButton";
import Accordion from "@/components/common/Accordion";
import { products } from "@/data/products";

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === id) || products[0];
  const [selectedSize, setSelectedSize] = useState("");

  const related = products.filter((p) => p.id !== product.id).slice(0, 4);
  const images = [product.image, product.hoverImage || product.image];

  const accordionItems = [
    { key: "materials", label: "Materials & Care", content: product.materials },
    { key: "delivery", label: "Delivery & Returns", content: "Complimentary shipping on all orders over €200. Standard delivery 3–5 business days. Free returns within 30 days of delivery." },
  ];

  return (
    _jsxDEV(PageShell, { children: 
      _jsxDEV('div', { className: "section-padding py-8 md:py-12"  , children: [
        _jsxDEV('div', { className: "grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-16"    , children: [
          /* Left: Images */
          _jsxDEV('div', { className: "md:col-span-3 space-y-4" , children: 
            images.map((img, i) => (
              _jsxDEV('div', { className: "aspect-[3/4] bg-secondary overflow-hidden"  , children: 
                _jsxDEV('img', { src: img, alt: product.name, className: "w-full h-full object-cover"  , loading: i === 0 ? "eager" : "lazy",}, void 0, false, {fileName: _jsxFileName, lineNumber: 32}, this )
              }, i, false, {fileName: _jsxFileName, lineNumber: 31}, this)
            ))
          }, void 0, false, {fileName: _jsxFileName, lineNumber: 29}, this)

          /* Right: Details */
          , _jsxDEV('div', { className: "md:col-span-2 md:sticky md:top-28 md:self-start"   , children: [
            _jsxDEV('p', { className: "text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-2"    , children: product.category}, void 0, false, {fileName: _jsxFileName, lineNumber: 39}, this)
            , _jsxDEV('h1', { className: "font-heading text-3xl md:text-4xl tracking-wide font-light"    , children: product.name}, void 0, false, {fileName: _jsxFileName, lineNumber: 40}, this)
            , _jsxDEV('p', { className: "text-lg text-muted-foreground mt-2 font-light"   , children: ["€", product.price]}, void 0, true, {fileName: _jsxFileName, lineNumber: 41}, this)

            , _jsxDEV('div', { className: "mt-8", children: [
              _jsxDEV('p', { className: "text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-3"    , children: "Size"}, void 0, false, {fileName: _jsxFileName, lineNumber: 44}, this)
              , _jsxDEV('div', { className: "flex flex-wrap gap-2"  , children: 
                product.sizes.map((size) => (
                  _jsxDEV('button', {

                    onClick: () => setSelectedSize(size),
                    className: `px-4 py-2 text-xs tracking-wider border transition-colors ${
                      selectedSize === size
                        ? "border-foreground bg-foreground text-background"
                        : "border-border hover:border-foreground"
                    }`,
 children: 
                    size
                  }, size, false, {fileName: _jsxFileName, lineNumber: 47}, this)
                ))
              }, void 0, false, {fileName: _jsxFileName, lineNumber: 45}, this)
            ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 43}, this)

            , _jsxDEV(GhostButton, { fullWidth: true, className: "mt-8", children: "Add to Cart"  }, void 0, false, {fileName: _jsxFileName, lineNumber: 62}, this)

            , _jsxDEV(TextButton, { muted: true, className: "mt-4", children: [
              _jsxDEV(Heart, { size: 14, strokeWidth: 1,}, void 0, false, {fileName: _jsxFileName, lineNumber: 65}, this ), " Save to Wishlist"
            ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 64}, this)

            , _jsxDEV('p', { className: "text-sm leading-relaxed text-muted-foreground mt-8 font-light"    , children: 
              product.description
            }, void 0, false, {fileName: _jsxFileName, lineNumber: 68}, this)

            , _jsxDEV('div', { className: "mt-8", children: 
              _jsxDEV(Accordion, { items: accordionItems,}, void 0, false, {fileName: _jsxFileName, lineNumber: 73}, this )
            }, void 0, false, {fileName: _jsxFileName, lineNumber: 72}, this)
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 38}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 27}, this)

        /* You May Also Like */
        , _jsxDEV('section', { className: "mt-20 md:mt-32" , children: [
          _jsxDEV('h2', { className: "font-heading text-2xl md:text-3xl tracking-[0.1em] font-light mb-10"     , children: "You May Also Like"   }, void 0, false, {fileName: _jsxFileName, lineNumber: 80}, this)
          , _jsxDEV(ProductGrid, { products: related, columns: 4,}, void 0, false, {fileName: _jsxFileName, lineNumber: 81}, this )
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 79}, this)
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 26}, this)
    }, void 0, false, {fileName: _jsxFileName, lineNumber: 25}, this)
  );
};

export default ProductDetail;
