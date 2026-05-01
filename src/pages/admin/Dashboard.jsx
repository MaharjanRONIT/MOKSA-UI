const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime";import AdminLayout from "@/components/layout/AdminLayout";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const kpis = [
  { label: "Total Revenue", value: "€48,290", change: "+12%" },
  { label: "Orders Today", value: "23", change: "+8%" },
  { label: "Active Products", value: "64", change: "" },
  { label: "New Customers", value: "156", change: "+24%" },
];

const chartData = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  revenue: 800 + Math.floor(Math.random() * 1200),
}));

const recentOrders = [
  { id: "MK-2841", customer: "Alexandra S.", total: "€600", status: "Shipped" },
  { id: "MK-2840", customer: "James L.", total: "€320", status: "Processing" },
  { id: "MK-2839", customer: "Maria K.", total: "€895", status: "Delivered" },
  { id: "MK-2838", customer: "David W.", total: "€195", status: "Pending" },
  { id: "MK-2837", customer: "Sofia R.", total: "€420", status: "Shipped" },
];

const AdminDashboard = () => (
  _jsxDEV(AdminLayout, { title: "Overview", children: [
    /* KPIs */
    _jsxDEV('div', { className: "grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"    , children: 
      kpis.map((kpi) => (
        _jsxDEV('div', { className: "admin-card", children: [
          _jsxDEV('p', { className: "text-[10px] tracking-[0.15em] uppercase"  , style: { color: "hsl(var(--admin-muted))" }, children: kpi.label}, void 0, false, {fileName: _jsxFileName, lineNumber: 30}, this)
          , _jsxDEV('p', { className: "text-2xl font-heading font-light mt-2"   , children: kpi.value}, void 0, false, {fileName: _jsxFileName, lineNumber: 31}, this)
          , kpi.change && _jsxDEV('p', { className: "text-xs mt-1" , style: { color: "hsl(120 40% 55%)" }, children: kpi.change}, void 0, false, {fileName: _jsxFileName, lineNumber: 32}, this)
        ]}, kpi.label, true, {fileName: _jsxFileName, lineNumber: 29}, this)
      ))
    }, void 0, false, {fileName: _jsxFileName, lineNumber: 27}, this)

    /* Chart */
    , _jsxDEV('div', { className: "admin-card mb-8" , children: [
      _jsxDEV('p', { className: "text-[10px] tracking-[0.15em] uppercase mb-6"   , style: { color: "hsl(var(--admin-muted))" }, children: "Revenue — Last 30 Days"    }, void 0, false, {fileName: _jsxFileName, lineNumber: 39}, this)
      , _jsxDEV('div', { className: "h-64", children: 
        _jsxDEV(ResponsiveContainer, { width: "100%", height: "100%", children: 
          _jsxDEV(LineChart, { data: chartData, children: [
            _jsxDEV(XAxis, { dataKey: "day", tick: { fontSize: 10, fill: "hsl(0 0% 45%)" }, axisLine: false, tickLine: false,}, void 0, false, {fileName: _jsxFileName, lineNumber: 43}, this )
            , _jsxDEV(YAxis, { tick: { fontSize: 10, fill: "hsl(0 0% 45%)" }, axisLine: false, tickLine: false,}, void 0, false, {fileName: _jsxFileName, lineNumber: 44}, this )
            , _jsxDEV(Tooltip, {
              contentStyle: { background: "hsl(0 0% 13%)", border: "1px solid hsl(0 0% 20%)", fontSize: 12 },
              labelStyle: { color: "hsl(0 0% 55%)" },
              itemStyle: { color: "hsl(0 0% 92%)" },}, void 0, false, {fileName: _jsxFileName, lineNumber: 45}, this
            )
            , _jsxDEV(Line, { type: "monotone", dataKey: "revenue", stroke: "hsl(0 0% 92%)"  , strokeWidth: 1.5, dot: false,}, void 0, false, {fileName: _jsxFileName, lineNumber: 50}, this )
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 42}, this)
        }, void 0, false, {fileName: _jsxFileName, lineNumber: 41}, this)
      }, void 0, false, {fileName: _jsxFileName, lineNumber: 40}, this)
    ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 38}, this)

    /* Recent Orders */
    , _jsxDEV('div', { className: "admin-card", children: [
      _jsxDEV('p', { className: "text-[10px] tracking-[0.15em] uppercase mb-6"   , style: { color: "hsl(var(--admin-muted))" }, children: "Recent Orders" }, void 0, false, {fileName: _jsxFileName, lineNumber: 58}, this)
      , _jsxDEV('table', { className: "w-full text-sm" , children: [
        _jsxDEV('thead', { children: 
          _jsxDEV('tr', { className: "text-[10px] tracking-[0.12em] uppercase"  , style: { color: "hsl(var(--admin-muted))", borderBottom: "1px solid hsl(var(--admin-border))" }, children: [
            _jsxDEV('th', { className: "text-left py-3 font-normal"  , children: "Order"}, void 0, false, {fileName: _jsxFileName, lineNumber: 62}, this)
            , _jsxDEV('th', { className: "text-left py-3 font-normal"  , children: "Customer"}, void 0, false, {fileName: _jsxFileName, lineNumber: 63}, this)
            , _jsxDEV('th', { className: "text-left py-3 font-normal"  , children: "Total"}, void 0, false, {fileName: _jsxFileName, lineNumber: 64}, this)
            , _jsxDEV('th', { className: "text-left py-3 font-normal"  , children: "Status"}, void 0, false, {fileName: _jsxFileName, lineNumber: 65}, this)
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 61}, this)
        }, void 0, false, {fileName: _jsxFileName, lineNumber: 60}, this)
        , _jsxDEV('tbody', { children: 
          recentOrders.map((o) => (
            _jsxDEV('tr', { style: { borderBottom: "1px solid hsl(var(--admin-border))" }, children: [
              _jsxDEV('td', { className: "py-3 font-light" , children: o.id}, void 0, false, {fileName: _jsxFileName, lineNumber: 71}, this)
              , _jsxDEV('td', { className: "py-3 font-light" , children: o.customer}, void 0, false, {fileName: _jsxFileName, lineNumber: 72}, this)
              , _jsxDEV('td', { className: "py-3 font-light" , children: o.total}, void 0, false, {fileName: _jsxFileName, lineNumber: 73}, this)
              , _jsxDEV('td', { className: "py-3", children: 
                _jsxDEV('span', { className: "text-[10px] tracking-wider uppercase px-3 py-1"    , style: { border: "1px solid hsl(var(--admin-border))" }, children: o.status}, void 0, false, {fileName: _jsxFileName, lineNumber: 75}, this)
              }, void 0, false, {fileName: _jsxFileName, lineNumber: 74}, this)
            ]}, o.id, true, {fileName: _jsxFileName, lineNumber: 70}, this)
          ))
        }, void 0, false, {fileName: _jsxFileName, lineNumber: 68}, this)
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 59}, this)
    ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 57}, this)
  ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 25}, this)
);

export default AdminDashboard;
