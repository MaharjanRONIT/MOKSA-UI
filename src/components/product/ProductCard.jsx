const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime";import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

const ProductCard = ({ id, name, price, image, hoverImage, category }) => (
  _jsxDEV(Link, { to: `/product/${id}`, className: "group block" , children: [
    _jsxDEV('div', { className: "relative aspect-[3/4] overflow-hidden mb-4 bg-secondary"    , children: [
      _jsxDEV('img', {
        src: image,
        alt: name,
        loading: "lazy",
        className: `absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${hoverImage ? "group-hover:opacity-0" : ""}`,}, void 0, false, {fileName: _jsxFileName, lineNumber: 16}, this
      )
      , hoverImage && (
        _jsxDEV('img', {
          src: hoverImage,
          alt: name,
          loading: "lazy",
          className: "absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"        ,}, void 0, false, {fileName: _jsxFileName, lineNumber: 23}, this
        )
      )
      , _jsxDEV('button', {
        className: "absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:scale-110"       ,
        onClick: (e) => e.preventDefault(),
 children: 
        _jsxDEV(Heart, { size: 16, strokeWidth: 1,}, void 0, false, {fileName: _jsxFileName, lineNumber: 34}, this )
      }, void 0, false, {fileName: _jsxFileName, lineNumber: 30}, this)
      , _jsxDEV('div', { className: "absolute bottom-0 left-0 right-0 p-4 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"         , children: 
        _jsxDEV('span', { className: "text-[10px] tracking-[0.2em] uppercase"  , children: "Quick Add" }, void 0, false, {fileName: _jsxFileName, lineNumber: 37}, this)
      }, void 0, false, {fileName: _jsxFileName, lineNumber: 36}, this)
    ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 15}, this)
    , category && (
      _jsxDEV('p', { className: "text-[10px] tracking-[0.15em] uppercase text-muted-foreground mb-1"    , children: category}, void 0, false, {fileName: _jsxFileName, lineNumber: 41}, this)
    )
    , _jsxDEV('p', { className: "text-xs tracking-[0.1em]" , children: name}, void 0, false, {fileName: _jsxFileName, lineNumber: 43}, this)
    , _jsxDEV('p', { className: "text-sm text-muted-foreground mt-1 font-light"   , children: ["€", price]}, void 0, true, {fileName: _jsxFileName, lineNumber: 44}, this)
  ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 14}, this)
);

export default ProductCard;
