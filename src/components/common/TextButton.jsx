const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime";
import { Link } from "react-router-dom";

const TextButton = ({ children, to, muted, className = "", ...props }) => {
  const classes = `btn-text text-[10px] ${muted ? "text-muted-foreground" : ""} ${className}`.trim();

  if (to) {
    return _jsxDEV(Link, { to: to, className: classes, children: children}, void 0, false, {fileName: _jsxFileName, lineNumber: 14}, this);
  }

  return _jsxDEV('button', { className: classes, ...props, children: children}, void 0, false, {fileName: _jsxFileName, lineNumber: 17}, this);
};

export default TextButton;
