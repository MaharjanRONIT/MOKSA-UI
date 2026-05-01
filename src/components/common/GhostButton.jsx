const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime";
import { Link } from "react-router-dom";








const GhostButton = ({ children, to, fullWidth, size = "default", className = "", ...props }) => {
  const base = size === "sm" ? "btn-ghost-sm" : "btn-ghost";
  const width = fullWidth ? "w-full" : "";
  const classes = `${base} ${width} ${className}`.trim();

  if (to) {
    return _jsxDEV(Link, { to: to, className: classes, children: children}, void 0, false, {fileName: _jsxFileName, lineNumber: 17}, this);
  }

  return _jsxDEV('button', { className: classes, ...props, children: children}, void 0, false, {fileName: _jsxFileName, lineNumber: 20}, this);
};

export default GhostButton;
