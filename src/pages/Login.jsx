const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime";import { Link } from "react-router-dom";
import GhostButton from "@/components/common/GhostButton";
import UnderlineInput from "@/components/common/UnderlineInput";
import Divider from "@/components/common/Divider";
import SocialButton from "@/components/common/SocialButton";

const Login = () => (
  _jsxDEV('div', { className: "min-h-screen flex flex-col"  , children: [
    _jsxDEV('nav', { className: "flex justify-center py-6"  , children: 
      _jsxDEV(Link, { to: "/", className: "font-heading text-2xl tracking-[0.3em] uppercase"   , children: "Moksa"}, void 0, false, {fileName: _jsxFileName, lineNumber: 10}, this)
    }, void 0, false, {fileName: _jsxFileName, lineNumber: 9}, this)

    , _jsxDEV('div', { className: "flex-1 flex items-center justify-center px-6"    , children: 
      _jsxDEV('div', { className: "w-full max-w-sm" , children: [
        _jsxDEV('h1', { className: "font-heading text-3xl md:text-4xl tracking-wide font-light text-center"     , children: "Welcome Back" }, void 0, false, {fileName: _jsxFileName, lineNumber: 15}, this)
        , _jsxDEV('p', { className: "text-xs text-muted-foreground text-center mt-2 tracking-wide"    , children: "Sign in to your Moksa account"     }, void 0, false, {fileName: _jsxFileName, lineNumber: 16}, this)

        , _jsxDEV('form', { className: "mt-10 space-y-5" , onSubmit: (e) => e.preventDefault(), children: [
          _jsxDEV(UnderlineInput, { type: "email", placeholder: "Email",}, void 0, false, {fileName: _jsxFileName, lineNumber: 19}, this )
          , _jsxDEV('div', { children: [
            _jsxDEV(UnderlineInput, { type: "password", placeholder: "Password",}, void 0, false, {fileName: _jsxFileName, lineNumber: 21}, this )
            , _jsxDEV('div', { className: "flex justify-end mt-2"  , children: 
              _jsxDEV('button', { className: "text-[10px] tracking-wider text-muted-foreground hover:text-foreground transition-colors"    , children: "Forgot password?"

              }, void 0, false, {fileName: _jsxFileName, lineNumber: 23}, this)
            }, void 0, false, {fileName: _jsxFileName, lineNumber: 22}, this)
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 20}, this)
          , _jsxDEV(GhostButton, { type: "submit", fullWidth: true, className: "mt-6", children: "Sign In" }, void 0, false, {fileName: _jsxFileName, lineNumber: 28}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 18}, this)

        , _jsxDEV(Divider, { withText: "or", className: "my-8",}, void 0, false, {fileName: _jsxFileName, lineNumber: 31}, this )

        , _jsxDEV(SocialButton, { children: "Continue with Google"  }, void 0, false, {fileName: _jsxFileName, lineNumber: 33}, this)

        , _jsxDEV('p', { className: "text-center mt-8 text-xs text-muted-foreground"   , children: ["New to Moksa?"
            , " "
          , _jsxDEV(Link, { to: "/signup", className: "text-foreground hover:opacity-60 transition-opacity"  , children: "Create an account →"

          }, void 0, false, {fileName: _jsxFileName, lineNumber: 37}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 35}, this)
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 14}, this)
    }, void 0, false, {fileName: _jsxFileName, lineNumber: 13}, this)
  ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 8}, this)
);

export default Login;
