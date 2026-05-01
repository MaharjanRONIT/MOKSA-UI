const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime";import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import PageShell from "@/components/layout/PageShell";
import GhostButton from "@/components/common/GhostButton";
import UnderlineInput from "@/components/common/UnderlineInput";
import UnderlineTextarea from "@/components/common/UnderlineTextarea";
import Divider from "@/components/common/Divider";

const faqs = [
  { q: "What is your shipping policy?", a: "We offer complimentary standard shipping on all orders over €200. Standard delivery takes 3–5 business days. Express options are available at checkout." },
  { q: "How do I return an item?", a: "Returns are accepted within 30 days of delivery. Items must be unworn, unwashed, and in original packaging. Initiate a return through your account dashboard." },
  { q: "Do you ship internationally?", a: "Yes, we ship to over 40 countries. International delivery typically takes 5–10 business days. Duties and taxes may apply depending on your location." },
  { q: "How should I care for my garments?", a: "Each garment includes specific care instructions on its label. Generally, we recommend cold washing, gentle cycles, and air drying to preserve the integrity of natural fibers." },
  { q: "Can I modify or cancel my order?", a: "Orders can be modified or cancelled within 2 hours of placement. After that, we begin processing and cannot guarantee changes. Contact us immediately if needed." },
  { q: "Do you offer gift wrapping?", a: "Yes. All orders can be gift-wrapped in our signature packaging at no additional cost. Simply select the gift option at checkout and include a personal message." },
];

const Contact = () => {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    _jsxDEV(PageShell, { children: 
      _jsxDEV('div', { className: "section-padding", children: [
        /* Header */
        _jsxDEV('div', { className: "text-center pt-12 md:pt-20 pb-16 md:pb-24"    , children: 
          _jsxDEV('h1', { className: "font-heading text-3xl md:text-5xl tracking-[0.1em] font-light"    , children: "Get in Touch"  }, void 0, false, {fileName: _jsxFileName, lineNumber: 26}, this)
        }, void 0, false, {fileName: _jsxFileName, lineNumber: 25}, this)

        /* Two columns */
        , _jsxDEV('div', { className: "grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 pb-20"     , children: [
          /* Contact form */
          _jsxDEV('div', { children: 
            _jsxDEV('form', { className: "space-y-6", onSubmit: (e) => e.preventDefault(), children: [
              _jsxDEV(UnderlineInput, { type: "text", placeholder: "Full Name" ,}, void 0, false, {fileName: _jsxFileName, lineNumber: 34}, this )
              , _jsxDEV(UnderlineInput, { type: "email", placeholder: "Email",}, void 0, false, {fileName: _jsxFileName, lineNumber: 35}, this )
              , _jsxDEV(UnderlineInput, { type: "text", placeholder: "Subject",}, void 0, false, {fileName: _jsxFileName, lineNumber: 36}, this )
              , _jsxDEV(UnderlineTextarea, { placeholder: "Message", rows: 4,}, void 0, false, {fileName: _jsxFileName, lineNumber: 37}, this )
              , _jsxDEV(GhostButton, { type: "submit", className: "mt-4", children: "Send Message →"  }, void 0, false, {fileName: _jsxFileName, lineNumber: 38}, this)
            ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 33}, this)
          }, void 0, false, {fileName: _jsxFileName, lineNumber: 32}, this)

          /* Contact info */
          , _jsxDEV('div', { className: "space-y-8", children: 
            [
              { label: "Email", value: "hello@moksa.com" },
              { label: "Instagram", value: "@moksa.studio" },
              { label: "Location", value: "Stockholm, Sweden" },
            ].map((item, i) => (
              _jsxDEV('div', { children: [
                _jsxDEV('p', { className: "text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-1"    , children: item.label}, void 0, false, {fileName: _jsxFileName, lineNumber: 50}, this)
                , _jsxDEV('p', { className: "text-sm font-light" , children: item.value}, void 0, false, {fileName: _jsxFileName, lineNumber: 51}, this)
                , i < 2 && _jsxDEV(Divider, { className: "mt-6",}, void 0, false, {fileName: _jsxFileName, lineNumber: 52}, this )
              ]}, i, true, {fileName: _jsxFileName, lineNumber: 49}, this)
            ))
          }, void 0, false, {fileName: _jsxFileName, lineNumber: 43}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 30}, this)

        , _jsxDEV(Divider, {}, void 0, false, {fileName: _jsxFileName, lineNumber: 58}, this )

        /* FAQ */
        , _jsxDEV('section', { className: "py-20 md:py-32 max-w-3xl mx-auto"   , children: [
          _jsxDEV('h2', { className: "font-heading text-2xl md:text-3xl tracking-[0.1em] font-light mb-12 text-center"      , children: "Frequently Asked Questions"

          }, void 0, false, {fileName: _jsxFileName, lineNumber: 62}, this)
          , _jsxDEV('div', { children: 
            faqs.map((faq, i) => (
              _jsxDEV('div', { className: "border-b border-border" , children: [
                _jsxDEV('button', {
                  onClick: () => setOpenFaq(openFaq === i ? null : i),
                  className: "w-full flex justify-between items-center py-5 text-sm tracking-wide text-left"       ,
 children: [
                  _jsxDEV('span', { className: "pr-4", children: faq.q}, void 0, false, {fileName: _jsxFileName, lineNumber: 72}, this)
                  , openFaq === i ? _jsxDEV(Minus, { size: 14, strokeWidth: 1, className: "shrink-0",}, void 0, false, {fileName: _jsxFileName, lineNumber: 73}, this ) : _jsxDEV(Plus, { size: 14, strokeWidth: 1, className: "shrink-0",}, void 0, false, {fileName: _jsxFileName, lineNumber: 73}, this )
                ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 68}, this)
                , openFaq === i && (
                  _jsxDEV('p', { className: "text-sm text-muted-foreground pb-5 font-light leading-relaxed"    , children: faq.a}, void 0, false, {fileName: _jsxFileName, lineNumber: 76}, this)
                )
              ]}, i, true, {fileName: _jsxFileName, lineNumber: 67}, this)
            ))
          }, void 0, false, {fileName: _jsxFileName, lineNumber: 65}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 61}, this)
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 23}, this)
    }, void 0, false, {fileName: _jsxFileName, lineNumber: 22}, this)
  );
};

export default Contact;
