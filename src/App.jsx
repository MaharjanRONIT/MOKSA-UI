const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime";import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import AppRoutes from "@/routes/AppRoutes";

const queryClient = new QueryClient();

const App = () => (
  _jsxDEV(QueryClientProvider, { client: queryClient, children: 
    _jsxDEV(TooltipProvider, { children: [
      _jsxDEV(Toaster, {}, void 0, false, {fileName: _jsxFileName, lineNumber: 13}, this )
      , _jsxDEV(Sonner, {}, void 0, false, {fileName: _jsxFileName, lineNumber: 14}, this )
      , _jsxDEV(BrowserRouter, { children: 
        _jsxDEV(AppRoutes, {}, void 0, false, {fileName: _jsxFileName, lineNumber: 16}, this )
      }, void 0, false, {fileName: _jsxFileName, lineNumber: 15}, this)
    ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 12}, this)
  }, void 0, false, {fileName: _jsxFileName, lineNumber: 11}, this)
);

export default App;
