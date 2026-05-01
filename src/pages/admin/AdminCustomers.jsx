const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime";import AdminLayout from "@/components/layout/AdminLayout";

const customers = [
  { name: "Alexandra Stone", email: "alex@email.com", orders: 8, spent: "€3,240", joined: "Jan 2024" },
  { name: "James Lee", email: "james@email.com", orders: 5, spent: "€1,890", joined: "Mar 2024" },
  { name: "Maria Kovacs", email: "maria@email.com", orders: 12, spent: "€5,410", joined: "Nov 2023" },
  { name: "David Wang", email: "david@email.com", orders: 3, spent: "€780", joined: "Jun 2025" },
  { name: "Sofia Rossi", email: "sofia@email.com", orders: 7, spent: "€2,960", joined: "Feb 2024" },
];

const AdminCustomers = () => (
  _jsxDEV(AdminLayout, { title: "Customers", children: [
    _jsxDEV('p', { className: "text-xs mb-6" , style: { color: "hsl(var(--admin-muted))" }, children: [customers.length, " customers" ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 13}, this)

    , _jsxDEV('div', { className: "admin-card overflow-x-auto" , children: 
      _jsxDEV('table', { className: "w-full text-sm" , children: [
        _jsxDEV('thead', { children: 
          _jsxDEV('tr', { className: "text-[10px] tracking-[0.12em] uppercase"  , style: { color: "hsl(var(--admin-muted))", borderBottom: "1px solid hsl(var(--admin-border))" }, children: [
            _jsxDEV('th', { className: "text-left py-3 font-normal"  , children: "Name"}, void 0, false, {fileName: _jsxFileName, lineNumber: 19}, this)
            , _jsxDEV('th', { className: "text-left py-3 font-normal"  , children: "Email"}, void 0, false, {fileName: _jsxFileName, lineNumber: 20}, this)
            , _jsxDEV('th', { className: "text-left py-3 font-normal"  , children: "Orders"}, void 0, false, {fileName: _jsxFileName, lineNumber: 21}, this)
            , _jsxDEV('th', { className: "text-left py-3 font-normal"  , children: "Total Spent" }, void 0, false, {fileName: _jsxFileName, lineNumber: 22}, this)
            , _jsxDEV('th', { className: "text-left py-3 font-normal"  , children: "Joined"}, void 0, false, {fileName: _jsxFileName, lineNumber: 23}, this)
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 18}, this)
        }, void 0, false, {fileName: _jsxFileName, lineNumber: 17}, this)
        , _jsxDEV('tbody', { children: 
          customers.map((c) => (
            _jsxDEV('tr', { className: "cursor-pointer hover:opacity-80" , style: { borderBottom: "1px solid hsl(var(--admin-border))" }, children: [
              _jsxDEV('td', { className: "py-3 font-light" , children: c.name}, void 0, false, {fileName: _jsxFileName, lineNumber: 29}, this)
              , _jsxDEV('td', { className: "py-3 font-light" , style: { color: "hsl(var(--admin-muted))" }, children: c.email}, void 0, false, {fileName: _jsxFileName, lineNumber: 30}, this)
              , _jsxDEV('td', { className: "py-3 font-light" , children: c.orders}, void 0, false, {fileName: _jsxFileName, lineNumber: 31}, this)
              , _jsxDEV('td', { className: "py-3 font-light" , children: c.spent}, void 0, false, {fileName: _jsxFileName, lineNumber: 32}, this)
              , _jsxDEV('td', { className: "py-3 font-light" , style: { color: "hsl(var(--admin-muted))" }, children: c.joined}, void 0, false, {fileName: _jsxFileName, lineNumber: 33}, this)
            ]}, c.email, true, {fileName: _jsxFileName, lineNumber: 28}, this)
          ))
        }, void 0, false, {fileName: _jsxFileName, lineNumber: 26}, this)
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 16}, this)
    }, void 0, false, {fileName: _jsxFileName, lineNumber: 15}, this)
  ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 12}, this)
);

export default AdminCustomers;
