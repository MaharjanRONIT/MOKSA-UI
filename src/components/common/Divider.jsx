const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime";

const Divider = ({ withText, className = "" }) => {
  if (withText) {
    return (
      _jsxDEV('div', { className: `flex items-center gap-4 ${className}`.trim(), children: [
        _jsxDEV('div', { className: "h-px bg-border flex-1"  ,}, void 0, false, {fileName: _jsxFileName, lineNumber: 10}, this )
        , _jsxDEV('span', { className: "text-[10px] tracking-wider text-muted-foreground"  , children: withText}, void 0, false, {fileName: _jsxFileName, lineNumber: 11}, this)
        , _jsxDEV('div', { className: "h-px bg-border flex-1"  ,}, void 0, false, {fileName: _jsxFileName, lineNumber: 12}, this )
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 9}, this)
    );
  }

  return _jsxDEV('div', { className: `h-px bg-border ${className}`.trim(),}, void 0, false, {fileName: _jsxFileName, lineNumber: 17}, this );
};

export default Divider;
