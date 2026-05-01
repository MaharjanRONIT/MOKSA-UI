const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime";import { useState } from "react";
import { Plus, Minus } from "lucide-react";
const Accordion = ({ items }) => {
  const [openKey, setOpenKey] = useState(null);

  return (
    _jsxDEV('div', { className: "border-t border-border" , children: 
      items.map((item) => (
        _jsxDEV('div', { className: "border-b border-border" , children: [
          _jsxDEV('button', {
            onClick: () => setOpenKey(openKey === item.key ? null : item.key),
            className: "w-full flex justify-between items-center py-4 text-xs tracking-[0.15em] uppercase"       ,
 children: [
            item.label
            , openKey === item.key ? _jsxDEV(Minus, { size: 14, strokeWidth: 1,}, void 0, false, {fileName: _jsxFileName, lineNumber: 26}, this ) : _jsxDEV(Plus, { size: 14, strokeWidth: 1,}, void 0, false, {fileName: _jsxFileName, lineNumber: 26}, this )
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 21}, this)
          , openKey === item.key && (
            _jsxDEV('p', { className: "text-sm text-muted-foreground pb-4 font-light leading-relaxed"    , children: 
              item.content
            }, void 0, false, {fileName: _jsxFileName, lineNumber: 29}, this)
          )
        ]}, item.key, true, {fileName: _jsxFileName, lineNumber: 20}, this)
      ))
    }, void 0, false, {fileName: _jsxFileName, lineNumber: 18}, this)
  );
};

export default Accordion;
