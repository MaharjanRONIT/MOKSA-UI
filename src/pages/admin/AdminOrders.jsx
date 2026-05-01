const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime";import { useState } from "react";
import AdminLayout from "@/components/layout/AdminLayout";

const statuses = ["All", "Pending", "Processing", "Shipped", "Delivered", "Cancelled"];

const orders = [
  { id: "MK-2841", customer: "Alexandra Stone", items: 2, total: "€600", status: "Shipped", date: "Mar 12, 2026" },
  { id: "MK-2840", customer: "James Lee", items: 1, total: "€320", status: "Processing", date: "Mar 12, 2026" },
  { id: "MK-2839", customer: "Maria Kovacs", items: 3, total: "€895", status: "Delivered", date: "Mar 11, 2026" },
  { id: "MK-2838", customer: "David Wang", items: 1, total: "€195", status: "Pending", date: "Mar 11, 2026" },
  { id: "MK-2837", customer: "Sofia Rossi", items: 2, total: "€420", status: "Shipped", date: "Mar 10, 2026" },
  { id: "MK-2836", customer: "Erik Nilsson", items: 1, total: "€590", status: "Delivered", date: "Mar 9, 2026" },
];

const AdminOrders = () => {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? orders : orders.filter((o) => o.status === filter);

  return (
    _jsxDEV(AdminLayout, { title: "Orders", children: [
      _jsxDEV('div', { className: "flex flex-wrap gap-4 mb-6"   , children: 
        statuses.map((s) => (
          _jsxDEV('button', {

            onClick: () => setFilter(s),
            className: `text-[11px] tracking-[0.15em] uppercase transition-colors ${
              filter === s ? "" : ""
            }`,
            style: { color: filter === s ? "hsl(var(--admin-foreground))" : "hsl(var(--admin-muted))" },
 children: 
            s
          }, s, false, {fileName: _jsxFileName, lineNumber: 23}, this)
        ))
      }, void 0, false, {fileName: _jsxFileName, lineNumber: 21}, this)

      , _jsxDEV('div', { className: "admin-card overflow-x-auto" , children: 
        _jsxDEV('table', { className: "w-full text-sm" , children: [
          _jsxDEV('thead', { children: 
            _jsxDEV('tr', { className: "text-[10px] tracking-[0.12em] uppercase"  , style: { color: "hsl(var(--admin-muted))", borderBottom: "1px solid hsl(var(--admin-border))" }, children: [
              _jsxDEV('th', { className: "text-left py-3 font-normal"  , children: "Order"}, void 0, false, {fileName: _jsxFileName, lineNumber: 40}, this)
              , _jsxDEV('th', { className: "text-left py-3 font-normal"  , children: "Customer"}, void 0, false, {fileName: _jsxFileName, lineNumber: 41}, this)
              , _jsxDEV('th', { className: "text-left py-3 font-normal"  , children: "Date"}, void 0, false, {fileName: _jsxFileName, lineNumber: 42}, this)
              , _jsxDEV('th', { className: "text-left py-3 font-normal"  , children: "Items"}, void 0, false, {fileName: _jsxFileName, lineNumber: 43}, this)
              , _jsxDEV('th', { className: "text-left py-3 font-normal"  , children: "Total"}, void 0, false, {fileName: _jsxFileName, lineNumber: 44}, this)
              , _jsxDEV('th', { className: "text-left py-3 font-normal"  , children: "Status"}, void 0, false, {fileName: _jsxFileName, lineNumber: 45}, this)
            ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 39}, this)
          }, void 0, false, {fileName: _jsxFileName, lineNumber: 38}, this)
          , _jsxDEV('tbody', { children: 
            filtered.map((o) => (
              _jsxDEV('tr', { className: "cursor-pointer hover:opacity-80" , style: { borderBottom: "1px solid hsl(var(--admin-border))" }, children: [
                _jsxDEV('td', { className: "py-3 font-light" , children: o.id}, void 0, false, {fileName: _jsxFileName, lineNumber: 51}, this)
                , _jsxDEV('td', { className: "py-3 font-light" , children: o.customer}, void 0, false, {fileName: _jsxFileName, lineNumber: 52}, this)
                , _jsxDEV('td', { className: "py-3 font-light" , style: { color: "hsl(var(--admin-muted))" }, children: o.date}, void 0, false, {fileName: _jsxFileName, lineNumber: 53}, this)
                , _jsxDEV('td', { className: "py-3 font-light" , children: o.items}, void 0, false, {fileName: _jsxFileName, lineNumber: 54}, this)
                , _jsxDEV('td', { className: "py-3 font-light" , children: o.total}, void 0, false, {fileName: _jsxFileName, lineNumber: 55}, this)
                , _jsxDEV('td', { className: "py-3", children: 
                  _jsxDEV('span', { className: "text-[10px] tracking-wider uppercase px-3 py-1"    , style: { border: "1px solid hsl(var(--admin-border))" }, children: o.status}, void 0, false, {fileName: _jsxFileName, lineNumber: 57}, this)
                }, void 0, false, {fileName: _jsxFileName, lineNumber: 56}, this)
              ]}, o.id, true, {fileName: _jsxFileName, lineNumber: 50}, this)
            ))
          }, void 0, false, {fileName: _jsxFileName, lineNumber: 48}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 37}, this)
      }, void 0, false, {fileName: _jsxFileName, lineNumber: 36}, this)
    ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 20}, this)
  );
};

export default AdminOrders;
