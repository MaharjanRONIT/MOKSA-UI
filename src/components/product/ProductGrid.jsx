const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime";import ProductCard from "./ProductCard";

const colClasses = {
  2: "grid-cols-2 md:grid-cols-2",
  3: "grid-cols-2 md:grid-cols-3",
  4: "grid-cols-2 md:grid-cols-4",
};

const ProductGrid = ({ products, columns = 3 }) => (
  _jsxDEV('div', { className: `grid ${colClasses[columns]} gap-4 md:gap-8`, children: 
    products.map((p) => (
      _jsxDEV(ProductCard, { ...p,}, p.id, false, {fileName: _jsxFileName, lineNumber: 18}, this )
    ))
  }, void 0, false, {fileName: _jsxFileName, lineNumber: 16}, this)
);

export default ProductGrid;
