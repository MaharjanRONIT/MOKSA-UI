const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime";import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Package, ShoppingCart, Users, UserPlus, Tag, Settings, LogOut } from "lucide-react";

const adminNav = [
  { label: "Overview", path: "/admin", icon: LayoutDashboard },
  { label: "Products", path: "/admin/products", icon: Package },
  { label: "Orders", path: "/admin/orders", icon: ShoppingCart },
  { label: "Customers", path: "/admin/customers", icon: Users },
  { label: "Team", path: "/admin/team", icon: UserPlus },
  { label: "Discounts", path: "/admin/discounts", icon: Tag },
  { label: "Settings", path: "/admin/settings", icon: Settings },
];

const AdminLayout = ({ children, title }) => {
  const location = useLocation();

  return (
    _jsxDEV('div', { className: "min-h-screen flex" , style: { background: "hsl(var(--admin-bg))", color: "hsl(var(--admin-foreground))" }, children: [
      _jsxDEV('aside', { className: "hidden md:flex w-60 flex-col border-r"    , style: { background: "hsl(var(--admin-sidebar))", borderColor: "hsl(var(--admin-border))" }, children: [
        _jsxDEV('div', { className: "p-6 pb-8" , children: [
          _jsxDEV(Link, { to: "/", className: "font-heading text-xl tracking-[0.25em] uppercase"   , style: { color: "hsl(var(--admin-foreground))" }, children: "Moksa"

          }, void 0, false, {fileName: _jsxFileName, lineNumber: 21}, this)
          , _jsxDEV('p', { className: "text-[10px] tracking-[0.15em] uppercase mt-1"   , style: { color: "hsl(var(--admin-muted))" }, children: "Admin"}, void 0, false, {fileName: _jsxFileName, lineNumber: 24}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 20}, this)

        , _jsxDEV('nav', { className: "flex-1 px-3" , children: 
          adminNav.map((item) => {
            const active = location.pathname === item.path;
            return (
              _jsxDEV(Link, {

                to: item.path,
                className: `flex items-center gap-3 px-3 py-2.5 mb-0.5 text-xs tracking-wider transition-colors ${
                  active ? "text-[hsl(var(--admin-foreground))]" : "text-[hsl(var(--admin-muted))] hover:text-[hsl(var(--admin-foreground))]"
                }`,
                style: active ? { background: "hsl(var(--admin-card))" } : {},
 children: [
                _jsxDEV(item.icon, { size: 15, strokeWidth: 1.5,}, void 0, false, {fileName: _jsxFileName, lineNumber: 39}, this )
                , item.label
              ]}, item.path, true, {fileName: _jsxFileName, lineNumber: 31}, this)
            );
          })
        }, void 0, false, {fileName: _jsxFileName, lineNumber: 27}, this)

        , _jsxDEV('div', { className: "p-3 mt-auto mb-4"  , children: 
          _jsxDEV(Link, {
            to: "/",
            className: "flex items-center gap-3 px-3 py-2.5 text-xs tracking-wider transition-colors"       ,
            style: { color: "hsl(var(--admin-muted))" },
 children: [
            _jsxDEV(LogOut, { size: 15, strokeWidth: 1.5,}, void 0, false, {fileName: _jsxFileName, lineNumber: 52}, this ), "Back to Store"

          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 47}, this)
        }, void 0, false, {fileName: _jsxFileName, lineNumber: 46}, this)
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 19}, this)

      , _jsxDEV('main', { className: "flex-1 overflow-auto" , children: [
        _jsxDEV('header', { className: "p-6 md:p-8 pb-0"  , children: 
          _jsxDEV('h1', { className: "font-heading text-2xl md:text-3xl tracking-wide font-light"    , children: title}, void 0, false, {fileName: _jsxFileName, lineNumber: 60}, this)
        }, void 0, false, {fileName: _jsxFileName, lineNumber: 59}, this)
        , _jsxDEV('div', { className: "p-6 md:p-8" , children: 
          children
        }, void 0, false, {fileName: _jsxFileName, lineNumber: 62}, this)
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 58}, this)
    ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 18}, this)
  );
};

export default AdminLayout;
