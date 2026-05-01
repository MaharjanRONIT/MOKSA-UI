const _jsxFileName = "";
import { jsxDEV as _jsxDEV } from "react/jsx-dev-runtime";
import Navbar from "./Navbar";
import Footer from "./Footer";

const PageShell = ({ children, navbar = true, footer = true }) =>
  _jsxDEV(
    "div",
    {
      className: "min-h-screen",
      children: [
        navbar &&
          _jsxDEV(
            Navbar,
            {},
            void 0,
            false,
            { fileName: _jsxFileName, lineNumber: 13 },
            this,
          ),
        children,
        footer &&
          _jsxDEV(
            Footer,
            {},
            void 0,
            false,
            { fileName: _jsxFileName, lineNumber: 15 },
            this,
          ),
      ],
    },
    void 0,
    true,
    { fileName: _jsxFileName, lineNumber: 12 },
    this,
  );

export default PageShell;
