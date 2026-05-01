const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime";import AdminLayout from "@/components/layout/AdminLayout";
import { products } from "@/data/products";

const AdminProducts = () => (
  _jsxDEV(AdminLayout, { title: "Products", children: [
    _jsxDEV('div', { className: "flex justify-between items-center mb-6"   , children: [
      _jsxDEV('p', { className: "text-xs", style: { color: "hsl(var(--admin-muted))" }, children: [products.length, " products" ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 7}, this)
      , _jsxDEV('button', { className: "text-xs tracking-[0.2em] uppercase px-5 py-2 border transition-colors"      ,
        style: { borderColor: "hsl(var(--admin-border))", color: "hsl(var(--admin-foreground))" }, children: "+ Add Product"

      }, void 0, false, {fileName: _jsxFileName, lineNumber: 8}, this)
    ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 6}, this)

    , _jsxDEV('div', { className: "admin-card overflow-x-auto" , children: 
      _jsxDEV('table', { className: "w-full text-sm" , children: [
        _jsxDEV('thead', { children: 
          _jsxDEV('tr', { className: "text-[10px] tracking-[0.12em] uppercase"  , style: { color: "hsl(var(--admin-muted))", borderBottom: "1px solid hsl(var(--admin-border))" }, children: [
            _jsxDEV('th', { className: "text-left py-3 font-normal"  , children: "Product"}, void 0, false, {fileName: _jsxFileName, lineNumber: 18}, this)
            , _jsxDEV('th', { className: "text-left py-3 font-normal"  , children: "Category"}, void 0, false, {fileName: _jsxFileName, lineNumber: 19}, this)
            , _jsxDEV('th', { className: "text-left py-3 font-normal"  , children: "Price"}, void 0, false, {fileName: _jsxFileName, lineNumber: 20}, this)
            , _jsxDEV('th', { className: "text-left py-3 font-normal"  , children: "Status"}, void 0, false, {fileName: _jsxFileName, lineNumber: 21}, this)
            , _jsxDEV('th', { className: "text-right py-3 font-normal"  , children: "Actions"}, void 0, false, {fileName: _jsxFileName, lineNumber: 22}, this)
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 17}, this)
        }, void 0, false, {fileName: _jsxFileName, lineNumber: 16}, this)
        , _jsxDEV('tbody', { children: 
          products.map((p) => (
            _jsxDEV('tr', { style: { borderBottom: "1px solid hsl(var(--admin-border))" }, children: [
              _jsxDEV('td', { className: "py-3", children: 
                _jsxDEV('div', { className: "flex items-center gap-3"  , children: [
                  _jsxDEV('div', { className: "w-10 h-12 bg-secondary overflow-hidden shrink-0"    , children: 
                    _jsxDEV('img', { src: p.image, alt: p.name, className: "w-full h-full object-cover"  ,}, void 0, false, {fileName: _jsxFileName, lineNumber: 31}, this )
                  }, void 0, false, {fileName: _jsxFileName, lineNumber: 30}, this)
                  , _jsxDEV('span', { className: "font-light", children: p.name}, void 0, false, {fileName: _jsxFileName, lineNumber: 33}, this)
                ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 29}, this)
              }, void 0, false, {fileName: _jsxFileName, lineNumber: 28}, this)
              , _jsxDEV('td', { className: "py-3 font-light" , style: { color: "hsl(var(--admin-muted))" }, children: p.category}, void 0, false, {fileName: _jsxFileName, lineNumber: 36}, this)
              , _jsxDEV('td', { className: "py-3 font-light" , children: ["€", p.price]}, void 0, true, {fileName: _jsxFileName, lineNumber: 37}, this)
              , _jsxDEV('td', { className: "py-3", children: 
                _jsxDEV('span', { className: "text-[10px] tracking-wider uppercase px-3 py-1"    ,
                  style: { border: "1px solid hsl(var(--admin-border))", color: p.isNew ? "hsl(120 40% 55%)" : "hsl(var(--admin-muted))" }, children: 
                  p.isNew ? "Published" : "Draft"
                }, void 0, false, {fileName: _jsxFileName, lineNumber: 39}, this)
              }, void 0, false, {fileName: _jsxFileName, lineNumber: 38}, this)
              , _jsxDEV('td', { className: "py-3 text-right" , children: 
                _jsxDEV('button', { className: "text-[10px] tracking-wider uppercase"  , style: { color: "hsl(var(--admin-muted))" }, children: "Edit"}, void 0, false, {fileName: _jsxFileName, lineNumber: 45}, this)
              }, void 0, false, {fileName: _jsxFileName, lineNumber: 44}, this)
            ]}, p.id, true, {fileName: _jsxFileName, lineNumber: 27}, this)
          ))
        }, void 0, false, {fileName: _jsxFileName, lineNumber: 25}, this)
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 15}, this)
    }, void 0, false, {fileName: _jsxFileName, lineNumber: 14}, this)
  ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 5}, this)
);

export default AdminProducts;
