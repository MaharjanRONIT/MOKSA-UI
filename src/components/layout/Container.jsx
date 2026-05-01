const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime";

const widths = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
  "2xl": "max-w-2xl",
  "3xl": "max-w-3xl",
  full: "w-full",
};

const Container = ({ children, className = "", maxWidth }) => (
  _jsxDEV('div', { className: `${maxWidth ? `${widths[maxWidth]} mx-auto` : ""} ${className}`.trim(), children: 
    children
  }, void 0, false, {fileName: _jsxFileName, lineNumber: 20}, this)
);

export default Container;
