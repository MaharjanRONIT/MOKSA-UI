const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime";import { Routes, Route } from "react-router-dom";
import Index from "@/pages/Index";
import Shop from "@/pages/Shop";
import ProductDetail from "@/pages/ProductDetail";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";
import Account from "@/pages/Account";
import AdminDashboard from "@/pages/admin/Dashboard";
import AdminProducts from "@/pages/admin/AdminProducts";
import AdminOrders from "@/pages/admin/AdminOrders";
import AdminCustomers from "@/pages/admin/AdminCustomers";
import AdminTeam from "@/pages/admin/AdminTeam";
import AdminDiscounts from "@/pages/admin/AdminDiscounts";
import NotFound from "@/pages/NotFound";

const AppRoutes = () => (
  _jsxDEV(Routes, { children: [
    _jsxDEV(Route, { path: "/", element: _jsxDEV(Index, {}, void 0, false, {fileName: _jsxFileName, lineNumber: 20}, this ),}, void 0, false, {fileName: _jsxFileName, lineNumber: 20}, this )
    , _jsxDEV(Route, { path: "/shop", element: _jsxDEV(Shop, {}, void 0, false, {fileName: _jsxFileName, lineNumber: 21}, this ),}, void 0, false, {fileName: _jsxFileName, lineNumber: 21}, this )
    , _jsxDEV(Route, { path: "/product/:id", element: _jsxDEV(ProductDetail, {}, void 0, false, {fileName: _jsxFileName, lineNumber: 22}, this ),}, void 0, false, {fileName: _jsxFileName, lineNumber: 22}, this )
    , _jsxDEV(Route, { path: "/about", element: _jsxDEV(About, {}, void 0, false, {fileName: _jsxFileName, lineNumber: 23}, this ),}, void 0, false, {fileName: _jsxFileName, lineNumber: 23}, this )
    , _jsxDEV(Route, { path: "/contact", element: _jsxDEV(Contact, {}, void 0, false, {fileName: _jsxFileName, lineNumber: 24}, this ),}, void 0, false, {fileName: _jsxFileName, lineNumber: 24}, this )
    , _jsxDEV(Route, { path: "/login", element: _jsxDEV(Login, {}, void 0, false, {fileName: _jsxFileName, lineNumber: 25}, this ),}, void 0, false, {fileName: _jsxFileName, lineNumber: 25}, this )
    , _jsxDEV(Route, { path: "/signup", element: _jsxDEV(Signup, {}, void 0, false, {fileName: _jsxFileName, lineNumber: 26}, this ),}, void 0, false, {fileName: _jsxFileName, lineNumber: 26}, this )
    , _jsxDEV(Route, { path: "/account", element: _jsxDEV(Account, {}, void 0, false, {fileName: _jsxFileName, lineNumber: 27}, this ),}, void 0, false, {fileName: _jsxFileName, lineNumber: 27}, this )
    , _jsxDEV(Route, { path: "/admin", element: _jsxDEV(AdminDashboard, {}, void 0, false, {fileName: _jsxFileName, lineNumber: 28}, this ),}, void 0, false, {fileName: _jsxFileName, lineNumber: 28}, this )
    , _jsxDEV(Route, { path: "/admin/products", element: _jsxDEV(AdminProducts, {}, void 0, false, {fileName: _jsxFileName, lineNumber: 29}, this ),}, void 0, false, {fileName: _jsxFileName, lineNumber: 29}, this )
    , _jsxDEV(Route, { path: "/admin/orders", element: _jsxDEV(AdminOrders, {}, void 0, false, {fileName: _jsxFileName, lineNumber: 30}, this ),}, void 0, false, {fileName: _jsxFileName, lineNumber: 30}, this )
    , _jsxDEV(Route, { path: "/admin/customers", element: _jsxDEV(AdminCustomers, {}, void 0, false, {fileName: _jsxFileName, lineNumber: 31}, this ),}, void 0, false, {fileName: _jsxFileName, lineNumber: 31}, this )
    , _jsxDEV(Route, { path: "/admin/team", element: _jsxDEV(AdminTeam, {}, void 0, false, {fileName: _jsxFileName, lineNumber: 32}, this ),}, void 0, false, {fileName: _jsxFileName, lineNumber: 32}, this )
    , _jsxDEV(Route, { path: "/admin/discounts", element: _jsxDEV(AdminDiscounts, {}, void 0, false, {fileName: _jsxFileName, lineNumber: 33}, this ),}, void 0, false, {fileName: _jsxFileName, lineNumber: 33}, this )
    , _jsxDEV(Route, { path: "*", element: _jsxDEV(NotFound, {}, void 0, false, {fileName: _jsxFileName, lineNumber: 34}, this ),}, void 0, false, {fileName: _jsxFileName, lineNumber: 34}, this )
  ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 19}, this)
);

export default AppRoutes;
