const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime";import { useState } from "react";
import AdminLayout from "@/components/layout/AdminLayout";

const discounts = [
  { code: "WELCOME15", type: "15% off", usage: 234, expiry: "Dec 31, 2026", active: true },
  { code: "SUMMER10", type: "10% off", usage: 89, expiry: "Aug 31, 2026", active: true },
  { code: "LOYALTY20", type: "€20 off", usage: 45, expiry: "No expiry", active: false },
];

const AdminDiscounts = () => {
  const [showCreate, setShowCreate] = useState(false);

  return (
    _jsxDEV(AdminLayout, { title: "Discounts", children: [
      _jsxDEV('div', { className: "flex justify-between items-center mb-6"   , children: [
        _jsxDEV('p', { className: "text-xs", style: { color: "hsl(var(--admin-muted))" }, children: [discounts.length, " discount codes"  ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 16}, this)
        , _jsxDEV('button', {
          onClick: () => setShowCreate(!showCreate),
          className: "text-xs tracking-[0.2em] uppercase px-5 py-2 border transition-colors"      ,
          style: { borderColor: "hsl(var(--admin-border))", color: "hsl(var(--admin-foreground))" },
 children: "+ Create Discount"

        }, void 0, false, {fileName: _jsxFileName, lineNumber: 17}, this)
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 15}, this)

      , showCreate && (
        _jsxDEV('div', { className: "admin-card mb-6" , children: [
          _jsxDEV('p', { className: "text-xs tracking-[0.15em] uppercase mb-4"   , style: { color: "hsl(var(--admin-muted))" }, children: "New Discount Code"  }, void 0, false, {fileName: _jsxFileName, lineNumber: 28}, this)
          , _jsxDEV('div', { className: "grid grid-cols-1 md:grid-cols-3 gap-4"   , children: [
            _jsxDEV('input', { type: "text", placeholder: "Code name" , className: "bg-transparent border-b px-0 py-2 text-sm focus:outline-none"     , style: { borderColor: "hsl(var(--admin-border))", color: "hsl(var(--admin-foreground))" },}, void 0, false, {fileName: _jsxFileName, lineNumber: 30}, this )
            , _jsxDEV('select', { className: "bg-transparent border-b px-0 py-2 text-sm focus:outline-none"     , style: { borderColor: "hsl(var(--admin-border))", color: "hsl(var(--admin-foreground))" }, children: [
              _jsxDEV('option', { value: "percent", children: "Percentage"}, void 0, false, {fileName: _jsxFileName, lineNumber: 32}, this)
              , _jsxDEV('option', { value: "fixed", children: "Fixed Amount" }, void 0, false, {fileName: _jsxFileName, lineNumber: 33}, this)
            ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 31}, this)
            , _jsxDEV('input', { type: "number", placeholder: "Value", className: "bg-transparent border-b px-0 py-2 text-sm focus:outline-none"     , style: { borderColor: "hsl(var(--admin-border))", color: "hsl(var(--admin-foreground))" },}, void 0, false, {fileName: _jsxFileName, lineNumber: 35}, this )
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 29}, this)
          , _jsxDEV('div', { className: "grid grid-cols-1 md:grid-cols-3 gap-4 mt-4"    , children: [
            _jsxDEV('input', { type: "number", placeholder: "Min order (€)"  , className: "bg-transparent border-b px-0 py-2 text-sm focus:outline-none"     , style: { borderColor: "hsl(var(--admin-border))", color: "hsl(var(--admin-foreground))" },}, void 0, false, {fileName: _jsxFileName, lineNumber: 38}, this )
            , _jsxDEV('input', { type: "date", className: "bg-transparent border-b px-0 py-2 text-sm focus:outline-none"     , style: { borderColor: "hsl(var(--admin-border))", color: "hsl(var(--admin-foreground))" },}, void 0, false, {fileName: _jsxFileName, lineNumber: 39}, this )
            , _jsxDEV('input', { type: "number", placeholder: "Usage limit" , className: "bg-transparent border-b px-0 py-2 text-sm focus:outline-none"     , style: { borderColor: "hsl(var(--admin-border))", color: "hsl(var(--admin-foreground))" },}, void 0, false, {fileName: _jsxFileName, lineNumber: 40}, this )
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 37}, this)
          , _jsxDEV('button', { className: "text-xs tracking-[0.2em] uppercase px-5 py-2 border mt-4 transition-colors"       , style: { borderColor: "hsl(var(--admin-border))" }, children: "Create"

          }, void 0, false, {fileName: _jsxFileName, lineNumber: 42}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 27}, this)
      )

      , _jsxDEV('div', { className: "admin-card overflow-x-auto" , children: 
        _jsxDEV('table', { className: "w-full text-sm" , children: [
          _jsxDEV('thead', { children: 
            _jsxDEV('tr', { className: "text-[10px] tracking-[0.12em] uppercase"  , style: { color: "hsl(var(--admin-muted))", borderBottom: "1px solid hsl(var(--admin-border))" }, children: [
              _jsxDEV('th', { className: "text-left py-3 font-normal"  , children: "Code"}, void 0, false, {fileName: _jsxFileName, lineNumber: 52}, this)
              , _jsxDEV('th', { className: "text-left py-3 font-normal"  , children: "Type"}, void 0, false, {fileName: _jsxFileName, lineNumber: 53}, this)
              , _jsxDEV('th', { className: "text-left py-3 font-normal"  , children: "Usage"}, void 0, false, {fileName: _jsxFileName, lineNumber: 54}, this)
              , _jsxDEV('th', { className: "text-left py-3 font-normal"  , children: "Expiry"}, void 0, false, {fileName: _jsxFileName, lineNumber: 55}, this)
              , _jsxDEV('th', { className: "text-left py-3 font-normal"  , children: "Status"}, void 0, false, {fileName: _jsxFileName, lineNumber: 56}, this)
            ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 51}, this)
          }, void 0, false, {fileName: _jsxFileName, lineNumber: 50}, this)
          , _jsxDEV('tbody', { children: 
            discounts.map((d) => (
              _jsxDEV('tr', { style: { borderBottom: "1px solid hsl(var(--admin-border))" }, children: [
                _jsxDEV('td', { className: "py-3 font-light tracking-wider"  , children: d.code}, void 0, false, {fileName: _jsxFileName, lineNumber: 62}, this)
                , _jsxDEV('td', { className: "py-3 font-light" , children: d.type}, void 0, false, {fileName: _jsxFileName, lineNumber: 63}, this)
                , _jsxDEV('td', { className: "py-3 font-light" , children: [d.usage, " uses" ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 64}, this)
                , _jsxDEV('td', { className: "py-3 font-light" , style: { color: "hsl(var(--admin-muted))" }, children: d.expiry}, void 0, false, {fileName: _jsxFileName, lineNumber: 65}, this)
                , _jsxDEV('td', { className: "py-3", children: 
                  _jsxDEV('span', { className: "text-[10px] tracking-wider uppercase"  , style: { color: d.active ? "hsl(120 40% 55%)" : "hsl(var(--admin-muted))" }, children: 
                    d.active ? "Active" : "Inactive"
                  }, void 0, false, {fileName: _jsxFileName, lineNumber: 67}, this)
                }, void 0, false, {fileName: _jsxFileName, lineNumber: 66}, this)
              ]}, d.code, true, {fileName: _jsxFileName, lineNumber: 61}, this)
            ))
          }, void 0, false, {fileName: _jsxFileName, lineNumber: 59}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 49}, this)
      }, void 0, false, {fileName: _jsxFileName, lineNumber: 48}, this)
    ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 14}, this)
  );
};

export default AdminDiscounts;
