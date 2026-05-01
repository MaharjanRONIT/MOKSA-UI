const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime";import { useState } from "react";
import AdminLayout from "@/components/layout/AdminLayout";

const members = [
  { name: "You (Founder)", email: "founder@moksa.com", role: "Admin", status: "Active", joined: "Jan 2023" },
  { name: "Anna Berg", email: "anna@moksa.com", role: "Staff", status: "Active", joined: "Mar 2024" },
  { name: "Lucas Chen", email: "lucas@moksa.com", role: "Staff", status: "Active", joined: "Jun 2024" },
];

const AdminTeam = () => {
  const [showInvite, setShowInvite] = useState(false);

  return (
    _jsxDEV(AdminLayout, { title: "Team", children: [
      _jsxDEV('div', { className: "flex justify-between items-center mb-6"   , children: [
        _jsxDEV('p', { className: "text-xs", style: { color: "hsl(var(--admin-muted))" }, children: [members.length, " members" ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 16}, this)
        , _jsxDEV('button', {
          onClick: () => setShowInvite(!showInvite),
          className: "text-xs tracking-[0.2em] uppercase px-5 py-2 border transition-colors"      ,
          style: { borderColor: "hsl(var(--admin-border))", color: "hsl(var(--admin-foreground))" },
 children: "+ Invite Member"

        }, void 0, false, {fileName: _jsxFileName, lineNumber: 17}, this)
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 15}, this)

      , showInvite && (
        _jsxDEV('div', { className: "admin-card mb-6" , children: [
          _jsxDEV('p', { className: "text-xs tracking-[0.15em] uppercase mb-4"   , style: { color: "hsl(var(--admin-muted))" }, children: "Invite New Member"  }, void 0, false, {fileName: _jsxFileName, lineNumber: 28}, this)
          , _jsxDEV('div', { className: "flex flex-col md:flex-row gap-4"   , children: [
            _jsxDEV('input', { type: "email", placeholder: "Email address" , className: "flex-1 bg-transparent border-b px-0 py-2 text-sm focus:outline-none"      , style: { borderColor: "hsl(var(--admin-border))", color: "hsl(var(--admin-foreground))" },}, void 0, false, {fileName: _jsxFileName, lineNumber: 30}, this )
            , _jsxDEV('select', { className: "bg-transparent border-b px-0 py-2 text-sm focus:outline-none"     , style: { borderColor: "hsl(var(--admin-border))", color: "hsl(var(--admin-foreground))" }, children: [
              _jsxDEV('option', { value: "staff", children: "Staff"}, void 0, false, {fileName: _jsxFileName, lineNumber: 32}, this)
              , _jsxDEV('option', { value: "admin", children: "Admin"}, void 0, false, {fileName: _jsxFileName, lineNumber: 33}, this)
            ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 31}, this)
            , _jsxDEV('button', { className: "text-xs tracking-[0.2em] uppercase px-5 py-2 border transition-colors"      , style: { borderColor: "hsl(var(--admin-border))" }, children: "Send Invite"

            }, void 0, false, {fileName: _jsxFileName, lineNumber: 35}, this)
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 29}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 27}, this)
      )

      /* Permissions card */
      , _jsxDEV('div', { className: "grid grid-cols-1 md:grid-cols-2 gap-4 mb-8"    , children: [
        _jsxDEV('div', { className: "admin-card", children: [
          _jsxDEV('p', { className: "text-xs tracking-[0.15em] uppercase mb-3"   , style: { color: "hsl(var(--admin-muted))" }, children: "Staff Permissions" }, void 0, false, {fileName: _jsxFileName, lineNumber: 45}, this)
          , _jsxDEV('p', { className: "text-sm font-light" , style: { color: "hsl(var(--admin-foreground))" }, children: "View & edit Orders and Products only. No access to Customers, Team, Discounts, or Settings."              }, void 0, false, {fileName: _jsxFileName, lineNumber: 46}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 44}, this)
        , _jsxDEV('div', { className: "admin-card", children: [
          _jsxDEV('p', { className: "text-xs tracking-[0.15em] uppercase mb-3"   , style: { color: "hsl(var(--admin-muted))" }, children: "Admin Permissions" }, void 0, false, {fileName: _jsxFileName, lineNumber: 49}, this)
          , _jsxDEV('p', { className: "text-sm font-light" , style: { color: "hsl(var(--admin-foreground))" }, children: "Full access including Team management, Discounts, Analytics, and all Settings."         }, void 0, false, {fileName: _jsxFileName, lineNumber: 50}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 48}, this)
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 43}, this)

      , _jsxDEV('div', { className: "admin-card overflow-x-auto" , children: 
        _jsxDEV('table', { className: "w-full text-sm" , children: [
          _jsxDEV('thead', { children: 
            _jsxDEV('tr', { className: "text-[10px] tracking-[0.12em] uppercase"  , style: { color: "hsl(var(--admin-muted))", borderBottom: "1px solid hsl(var(--admin-border))" }, children: [
              _jsxDEV('th', { className: "text-left py-3 font-normal"  , children: "Name"}, void 0, false, {fileName: _jsxFileName, lineNumber: 58}, this)
              , _jsxDEV('th', { className: "text-left py-3 font-normal"  , children: "Email"}, void 0, false, {fileName: _jsxFileName, lineNumber: 59}, this)
              , _jsxDEV('th', { className: "text-left py-3 font-normal"  , children: "Role"}, void 0, false, {fileName: _jsxFileName, lineNumber: 60}, this)
              , _jsxDEV('th', { className: "text-left py-3 font-normal"  , children: "Status"}, void 0, false, {fileName: _jsxFileName, lineNumber: 61}, this)
              , _jsxDEV('th', { className: "text-left py-3 font-normal"  , children: "Joined"}, void 0, false, {fileName: _jsxFileName, lineNumber: 62}, this)
              , _jsxDEV('th', { className: "text-right py-3 font-normal"  , children: "Actions"}, void 0, false, {fileName: _jsxFileName, lineNumber: 63}, this)
            ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 57}, this)
          }, void 0, false, {fileName: _jsxFileName, lineNumber: 56}, this)
          , _jsxDEV('tbody', { children: 
            members.map((m) => (
              _jsxDEV('tr', { style: { borderBottom: "1px solid hsl(var(--admin-border))" }, children: [
                _jsxDEV('td', { className: "py-3 font-light" , children: m.name}, void 0, false, {fileName: _jsxFileName, lineNumber: 69}, this)
                , _jsxDEV('td', { className: "py-3 font-light" , style: { color: "hsl(var(--admin-muted))" }, children: m.email}, void 0, false, {fileName: _jsxFileName, lineNumber: 70}, this)
                , _jsxDEV('td', { className: "py-3", children: 
                  _jsxDEV('span', { className: "text-[10px] tracking-wider uppercase px-3 py-1"    , style: { border: "1px solid hsl(var(--admin-border))" }, children: m.role}, void 0, false, {fileName: _jsxFileName, lineNumber: 72}, this)
                }, void 0, false, {fileName: _jsxFileName, lineNumber: 71}, this)
                , _jsxDEV('td', { className: "py-3 text-xs" , style: { color: "hsl(120 40% 55%)" }, children: m.status}, void 0, false, {fileName: _jsxFileName, lineNumber: 74}, this)
                , _jsxDEV('td', { className: "py-3 font-light" , style: { color: "hsl(var(--admin-muted))" }, children: m.joined}, void 0, false, {fileName: _jsxFileName, lineNumber: 75}, this)
                , _jsxDEV('td', { className: "py-3 text-right" , children: 
                  m.name !== "You (Founder)" && (
                    _jsxDEV('button', { className: "text-[10px] tracking-wider uppercase"  , style: { color: "hsl(var(--admin-muted))" }, children: "Remove"}, void 0, false, {fileName: _jsxFileName, lineNumber: 78}, this)
                  )
                }, void 0, false, {fileName: _jsxFileName, lineNumber: 76}, this)
              ]}, m.email, true, {fileName: _jsxFileName, lineNumber: 68}, this)
            ))
          }, void 0, false, {fileName: _jsxFileName, lineNumber: 66}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 55}, this)
      }, void 0, false, {fileName: _jsxFileName, lineNumber: 54}, this)
    ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 14}, this)
  );
};

export default AdminTeam;
