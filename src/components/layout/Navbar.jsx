const _jsxFileName = "";import {jsxDEV as _jsxDEV, Fragment as _Fragment} from "react/jsx-dev-runtime";import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Search, ShoppingBag, User, Menu, X } from "lucide-react";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  if (location.pathname.startsWith("/admin")) return null;

  return (
    _jsxDEV(_Fragment, { children: [
      _jsxDEV('nav', { className: "fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-sm"      , children: [
        _jsxDEV('div', { className: "section-padding flex items-center justify-between h-16 md:h-20"     , children: [
          _jsxDEV('div', { className: "hidden md:flex items-center gap-8"   , children: [
            _jsxDEV(Link, { to: "/shop", className: "nav-link", children: "Shop"}, void 0, false, {fileName: _jsxFileName, lineNumber: 16}, this)
            , _jsxDEV(Link, { to: "/about", className: "nav-link", children: "About"}, void 0, false, {fileName: _jsxFileName, lineNumber: 17}, this)
            , _jsxDEV(Link, { to: "/contact", className: "nav-link", children: "Contact"}, void 0, false, {fileName: _jsxFileName, lineNumber: 18}, this)
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 15}, this)

          , _jsxDEV('button', { className: "md:hidden", onClick: () => setMobileOpen(!mobileOpen), children: 
            mobileOpen ? _jsxDEV(X, { size: 20, strokeWidth: 1,}, void 0, false, {fileName: _jsxFileName, lineNumber: 22}, this ) : _jsxDEV(Menu, { size: 20, strokeWidth: 1,}, void 0, false, {fileName: _jsxFileName, lineNumber: 22}, this )
          }, void 0, false, {fileName: _jsxFileName, lineNumber: 21}, this)

          , _jsxDEV(Link, {
            to: "/",
            className: "absolute left-1/2 -translate-x-1/2 font-heading text-2xl tracking-[0.3em] uppercase"      ,
 children: "Moksa"

          }, void 0, false, {fileName: _jsxFileName, lineNumber: 25}, this)

          , _jsxDEV('div', { className: "flex items-center gap-5"  , children: [
            _jsxDEV('button', { className: "hover:opacity-60 transition-opacity" , children: 
              _jsxDEV(Search, { size: 17, strokeWidth: 1,}, void 0, false, {fileName: _jsxFileName, lineNumber: 34}, this )
            }, void 0, false, {fileName: _jsxFileName, lineNumber: 33}, this)
            , _jsxDEV(Link, { to: "/account", className: "hover:opacity-60 transition-opacity" , children: 
              _jsxDEV(User, { size: 17, strokeWidth: 1,}, void 0, false, {fileName: _jsxFileName, lineNumber: 37}, this )
            }, void 0, false, {fileName: _jsxFileName, lineNumber: 36}, this)
            , _jsxDEV('button', { className: "hover:opacity-60 transition-opacity" , children: 
              _jsxDEV(ShoppingBag, { size: 17, strokeWidth: 1,}, void 0, false, {fileName: _jsxFileName, lineNumber: 40}, this )
            }, void 0, false, {fileName: _jsxFileName, lineNumber: 39}, this)
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 32}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 14}, this)
        , _jsxDEV('div', { className: "h-px bg-border" ,}, void 0, false, {fileName: _jsxFileName, lineNumber: 44}, this )
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 13}, this)

      , mobileOpen && (
        _jsxDEV('div', { className: "fixed inset-0 z-40 bg-background pt-20 px-6 md:hidden"      , children: 
          _jsxDEV('div', { className: "flex flex-col gap-8 pt-10"   , children: [
            _jsxDEV(Link, { to: "/shop", className: "font-heading text-2xl tracking-widest"  , onClick: () => setMobileOpen(false), children: "Shop"}, void 0, false, {fileName: _jsxFileName, lineNumber: 50}, this)
            , _jsxDEV(Link, { to: "/about", className: "font-heading text-2xl tracking-widest"  , onClick: () => setMobileOpen(false), children: "About"}, void 0, false, {fileName: _jsxFileName, lineNumber: 51}, this)
            , _jsxDEV(Link, { to: "/contact", className: "font-heading text-2xl tracking-widest"  , onClick: () => setMobileOpen(false), children: "Contact"}, void 0, false, {fileName: _jsxFileName, lineNumber: 52}, this)
            , _jsxDEV('div', { className: "h-px bg-border my-2"  ,}, void 0, false, {fileName: _jsxFileName, lineNumber: 53}, this )
            , _jsxDEV(Link, { to: "/login", className: "nav-link", onClick: () => setMobileOpen(false), children: "Sign In" }, void 0, false, {fileName: _jsxFileName, lineNumber: 54}, this)
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 49}, this)
        }, void 0, false, {fileName: _jsxFileName, lineNumber: 48}, this)
      )

      , _jsxDEV('div', { className: "h-16 md:h-20" ,}, void 0, false, {fileName: _jsxFileName, lineNumber: 59}, this )
    ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 12}, this)
  );
};

export default Navbar;
