const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime";import { useState } from "react";
import { Link } from "react-router-dom";
import { User, Heart, MapPin, LogOut, Package } from "lucide-react";
import PageShell from "@/components/layout/PageShell";
import ProductCard from "@/components/product/ProductCard";
import GhostButton from "@/components/common/GhostButton";
import UnderlineInput from "@/components/common/UnderlineInput";
import TextButton from "@/components/common/TextButton";
import { products } from "@/data/products";

const tabs = [
  { key: "orders", label: "Orders", icon: Package },
  { key: "wishlist", label: "Wishlist", icon: Heart },
  { key: "profile", label: "Profile", icon: User },
  { key: "addresses", label: "Addresses", icon: MapPin },
];

const mockOrders = [
  { id: "MK-2841", date: "Mar 12, 2026", items: 2, total: 600, status: "Shipped" },
  { id: "MK-2756", date: "Feb 28, 2026", items: 1, total: 280, status: "Delivered" },
  { id: "MK-2690", date: "Jan 15, 2026", items: 3, total: 895, status: "Delivered" },
];

const Account = () => {
  const [active, setActive] = useState("orders");

  return (
    _jsxDEV(PageShell, { children: 
      _jsxDEV('div', { className: "section-padding py-8 md:py-12"  , children: 
        _jsxDEV('div', { className: "grid grid-cols-1 md:grid-cols-[220px_1fr] gap-12"   , children: [
          /* Sidebar */
          _jsxDEV('aside', { children: [
            _jsxDEV('div', { className: "flex items-center gap-4 mb-8"   , children: [
              _jsxDEV('div', { className: "w-12 h-12 rounded-full bg-secondary flex items-center justify-center"      , children: 
                _jsxDEV(User, { size: 18, strokeWidth: 1,}, void 0, false, {fileName: _jsxFileName, lineNumber: 35}, this )
              }, void 0, false, {fileName: _jsxFileName, lineNumber: 34}, this)
              , _jsxDEV('div', { children: [
                _jsxDEV('p', { className: "font-heading text-lg tracking-wide"  , children: "Alexandra"}, void 0, false, {fileName: _jsxFileName, lineNumber: 38}, this)
                , _jsxDEV('p', { className: "text-[10px] text-muted-foreground tracking-wider uppercase"   , children: "Member since 2024"  }, void 0, false, {fileName: _jsxFileName, lineNumber: 39}, this)
              ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 37}, this)
            ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 33}, this)
            , _jsxDEV('nav', { className: "space-y-1", children: [
              tabs.map((tab) => (
                _jsxDEV('button', {

                  onClick: () => setActive(tab.key),
                  className: `w-full flex items-center gap-3 px-3 py-2.5 text-xs tracking-wider transition-colors ${
                    active === tab.key
                      ? "text-foreground border-l-2 border-foreground"
                      : "text-muted-foreground hover:text-foreground border-l-2 border-transparent"
                  }`,
 children: [
                  _jsxDEV(tab.icon, { size: 15, strokeWidth: 1,}, void 0, false, {fileName: _jsxFileName, lineNumber: 53}, this )
                  , tab.label
                ]}, tab.key, true, {fileName: _jsxFileName, lineNumber: 44}, this)
              ))
              , _jsxDEV(Link, { to: "/", className: "w-full flex items-center gap-3 px-3 py-2.5 text-xs tracking-wider text-muted-foreground hover:text-foreground border-l-2 border-transparent transition-colors"            , children: [
                _jsxDEV(LogOut, { size: 15, strokeWidth: 1,}, void 0, false, {fileName: _jsxFileName, lineNumber: 58}, this ), "Log Out"

              ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 57}, this)
            ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 42}, this)
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 32}, this)

          /* Content */
          , _jsxDEV('main', { children: [
            active === "orders" && (
              _jsxDEV('div', { children: [
                _jsxDEV('h2', { className: "font-heading text-2xl tracking-wide font-light mb-8"    , children: "My Orders" }, void 0, false, {fileName: _jsxFileName, lineNumber: 68}, this)
                , mockOrders.length === 0 ? (
                  _jsxDEV('p', { className: "font-heading text-lg italic text-muted-foreground"   , children: "No orders yet."  }, void 0, false, {fileName: _jsxFileName, lineNumber: 70}, this)
                ) : (
                  _jsxDEV('div', { className: "overflow-x-auto", children: 
                    _jsxDEV('table', { className: "w-full text-sm" , children: [
                      _jsxDEV('thead', { children: 
                        _jsxDEV('tr', { className: "border-b border-border text-[10px] tracking-[0.15em] uppercase text-muted-foreground"     , children: [
                          _jsxDEV('th', { className: "text-left py-3 font-normal"  , children: "Order"}, void 0, false, {fileName: _jsxFileName, lineNumber: 76}, this)
                          , _jsxDEV('th', { className: "text-left py-3 font-normal"  , children: "Date"}, void 0, false, {fileName: _jsxFileName, lineNumber: 77}, this)
                          , _jsxDEV('th', { className: "text-left py-3 font-normal"  , children: "Items"}, void 0, false, {fileName: _jsxFileName, lineNumber: 78}, this)
                          , _jsxDEV('th', { className: "text-left py-3 font-normal"  , children: "Total"}, void 0, false, {fileName: _jsxFileName, lineNumber: 79}, this)
                          , _jsxDEV('th', { className: "text-left py-3 font-normal"  , children: "Status"}, void 0, false, {fileName: _jsxFileName, lineNumber: 80}, this)
                          , _jsxDEV('th', { className: "text-right py-3 font-normal"  ,}, void 0, false, {fileName: _jsxFileName, lineNumber: 81}, this)
                        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 75}, this)
                      }, void 0, false, {fileName: _jsxFileName, lineNumber: 74}, this)
                      , _jsxDEV('tbody', { children: 
                        mockOrders.map((order) => (
                          _jsxDEV('tr', { className: "border-b border-border" , children: [
                            _jsxDEV('td', { className: "py-4 font-light" , children: order.id}, void 0, false, {fileName: _jsxFileName, lineNumber: 87}, this)
                            , _jsxDEV('td', { className: "py-4 font-light text-muted-foreground"  , children: order.date}, void 0, false, {fileName: _jsxFileName, lineNumber: 88}, this)
                            , _jsxDEV('td', { className: "py-4 font-light" , children: order.items}, void 0, false, {fileName: _jsxFileName, lineNumber: 89}, this)
                            , _jsxDEV('td', { className: "py-4 font-light" , children: ["€", order.total]}, void 0, true, {fileName: _jsxFileName, lineNumber: 90}, this)
                            , _jsxDEV('td', { className: "py-4", children: 
                              _jsxDEV('span', { className: "text-[10px] tracking-wider uppercase border border-border px-3 py-1"      , children: order.status}, void 0, false, {fileName: _jsxFileName, lineNumber: 92}, this)
                            }, void 0, false, {fileName: _jsxFileName, lineNumber: 91}, this)
                            , _jsxDEV('td', { className: "py-4 text-right" , children: 
                              _jsxDEV(TextButton, { children: "Track →" }, void 0, false, {fileName: _jsxFileName, lineNumber: 95}, this)
                            }, void 0, false, {fileName: _jsxFileName, lineNumber: 94}, this)
                          ]}, order.id, true, {fileName: _jsxFileName, lineNumber: 86}, this)
                        ))
                      }, void 0, false, {fileName: _jsxFileName, lineNumber: 84}, this)
                    ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 73}, this)
                  }, void 0, false, {fileName: _jsxFileName, lineNumber: 72}, this)
                )
              ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 67}, this)
            )

            , active === "wishlist" && (
              _jsxDEV('div', { children: [
                _jsxDEV('h2', { className: "font-heading text-2xl tracking-wide font-light mb-8"    , children: "Wishlist"}, void 0, false, {fileName: _jsxFileName, lineNumber: 108}, this)
                , _jsxDEV('div', { className: "grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6"    , children: 
                  products.slice(0, 3).map((p) => (
                    _jsxDEV(ProductCard, { ...p,}, p.id, false, {fileName: _jsxFileName, lineNumber: 111}, this )
                  ))
                }, void 0, false, {fileName: _jsxFileName, lineNumber: 109}, this)
              ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 107}, this)
            )

            , active === "profile" && (
              _jsxDEV('div', { children: [
                _jsxDEV('h2', { className: "font-heading text-2xl tracking-wide font-light mb-8"    , children: "Profile"}, void 0, false, {fileName: _jsxFileName, lineNumber: 119}, this)
                , _jsxDEV('form', { className: "max-w-md space-y-5" , onSubmit: (e) => e.preventDefault(), children: [
                  _jsxDEV(UnderlineInput, { type: "text", placeholder: "Full Name" , defaultValue: "Alexandra",}, void 0, false, {fileName: _jsxFileName, lineNumber: 121}, this )
                  , _jsxDEV(UnderlineInput, { type: "email", placeholder: "Email", defaultValue: "alexandra@email.com",}, void 0, false, {fileName: _jsxFileName, lineNumber: 122}, this )
                  , _jsxDEV(UnderlineInput, { type: "tel", placeholder: "Phone",}, void 0, false, {fileName: _jsxFileName, lineNumber: 123}, this )
                  , _jsxDEV(GhostButton, { type: "submit", className: "mt-4", children: "Save Changes" }, void 0, false, {fileName: _jsxFileName, lineNumber: 124}, this)
                ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 120}, this)
              ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 118}, this)
            )

            , active === "addresses" && (
              _jsxDEV('div', { children: [
                _jsxDEV('h2', { className: "font-heading text-2xl tracking-wide font-light mb-8"    , children: "Saved Addresses" }, void 0, false, {fileName: _jsxFileName, lineNumber: 131}, this)
                , _jsxDEV('div', { className: "border border-border p-6 max-w-md"   , children: [
                  _jsxDEV('p', { className: "text-xs tracking-wider uppercase text-muted-foreground mb-2"    , children: "Default"}, void 0, false, {fileName: _jsxFileName, lineNumber: 133}, this)
                  , _jsxDEV('p', { className: "text-sm font-light" , children: "Alexandra Stone" }, void 0, false, {fileName: _jsxFileName, lineNumber: 134}, this)
                  , _jsxDEV('p', { className: "text-sm font-light text-muted-foreground"  , children: "47 Kungsgatan, Stockholm 111 56, Sweden"     }, void 0, false, {fileName: _jsxFileName, lineNumber: 135}, this)
                  , _jsxDEV('div', { className: "flex gap-4 mt-4"  , children: [
                    _jsxDEV(TextButton, { children: "Edit"}, void 0, false, {fileName: _jsxFileName, lineNumber: 137}, this)
                    , _jsxDEV(TextButton, { muted: true, children: "Delete"}, void 0, false, {fileName: _jsxFileName, lineNumber: 138}, this)
                  ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 136}, this)
                ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 132}, this)
                , _jsxDEV(TextButton, { className: "mt-6", children: "+ Add New Address"   }, void 0, false, {fileName: _jsxFileName, lineNumber: 141}, this)
              ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 130}, this)
            )
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 65}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 30}, this)
      }, void 0, false, {fileName: _jsxFileName, lineNumber: 29}, this)
    }, void 0, false, {fileName: _jsxFileName, lineNumber: 28}, this)
  );
};

export default Account;
