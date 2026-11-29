import { useState } from 'react';
import { NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import {
  Activity, Bell, ChevronDown, ChevronLeft, ClipboardCheck, Database,
  FileBarChart, GraduationCap, HeartPulse, LayoutDashboard, Menu,
  MessageSquareText, Search, Settings, ShieldCheck, Stethoscope,
  Tractor, UserRound, Users, Wifi, X,
} from 'lucide-react';
import { Overview } from './pages/Overview';
import { ModulePage } from './pages/ModulePage';
import { Login } from './pages/Login';

const navItems = [
  { label: 'Overview', path: '/', icon: LayoutDashboard },
  { label: 'Farmers Management', path: '/farmers', icon: Users },
  { label: 'Goat Management', path: '/goats', icon: Tractor },
  { label: 'Disease Detection', path: '/disease-detection', icon: HeartPulse },
  { label: 'AI Model Management', path: '/ai-models', icon: Activity },
  { label: 'Veterinary Officers', path: '/veterinarians', icon: Stethoscope },
  { label: 'Disease Knowledge Base', path: '/knowledge-base', icon: ClipboardCheck },
  { label: 'Educational Content', path: '/educational-content', icon: GraduationCap },
  { label: 'USSD & SMS', path: '/communications', icon: MessageSquareText },
  { label: 'Notifications', path: '/notifications', icon: Bell },
  { label: 'Reports & Analytics', path: '/reports', icon: FileBarChart },
  { label: 'System Users & Roles', path: '/users', icon: ShieldCheck },
  { label: 'Audit Logs', path: '/audit-logs', icon: Database },
  { label: 'System Settings', path: '/settings', icon: Settings },
];

function Shell() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const current = navItems.find((item) =>
    item.path === '/' ? location.pathname === '/' : location.pathname.startsWith(item.path),
  );

  return (
    <div className={`app-shell ${collapsed ? 'collapsed' : ''}`}>
      <aside className={`sidebar ${mobileOpen ? 'mobile-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><Tractor size={22} /></div>
          <div className="brand-copy">
            <strong>MifugoCare</strong>
            <span>Admin Console</span>
          </div>
          <button className="mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X /></button>
        </div>
        <nav className="nav-list" aria-label="Main navigation">
          {navItems.map(({ label, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}
              title={collapsed ? label : undefined}
            >
              <Icon size={19} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <button className="collapse-button" onClick={() => setCollapsed((value) => !value)}>
          <ChevronLeft size={18} />
          <span>Collapse</span>
        </button>
      </aside>

      {mobileOpen && <button className="sidebar-backdrop" onClick={() => setMobileOpen(false)} aria-label="Close navigation" />}

      <div className="main-column">
        <header className="topbar">
          <button className="icon-button menu-button" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu /></button>
          <div className="breadcrumbs">
            <span>Administration</span>
            <b>/</b>
            <strong>{current?.label ?? 'Page'}</strong>
          </div>
          <div className="topbar-actions">
            <label className="search-box">
              <Search size={17} />
              <input aria-label="Global search" placeholder="Search system..." />
              <kbd>⌘ K</kbd>
            </label>
            <button className="icon-button notification-button" aria-label="Notifications">
              <Bell size={19} /><span />
            </button>
            <button className="profile-button">
              <div className="avatar">SA</div>
              <div className="profile-copy"><strong>System Admin</strong><span>Super Administrator</span></div>
              <ChevronDown size={16} />
            </button>
          </div>
        </header>

        <main className="content">
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/farmers" element={<ModulePage module="farmers" title="Farmers Management" />} />
            <Route path="/goats" element={<ModulePage module="goats" title="Goat Management" />} />
            <Route path="/disease-detection" element={<ModulePage module="disease-detection" title="Disease Detection" />} />
            <Route path="/ai-models" element={<ModulePage module="ai-models" title="AI Model Management" />} />
            <Route path="/veterinarians" element={<ModulePage module="veterinarians" title="Veterinary Officers" />} />
            <Route path="/knowledge-base" element={<ModulePage module="knowledge-base" title="Disease Knowledge Base" />} />
            <Route path="/educational-content" element={<ModulePage module="educational-content" title="Educational Content" />} />
            <Route path="/communications" element={<ModulePage module="communications" title="USSD & SMS Management" />} />
            <Route path="/notifications" element={<ModulePage module="notifications" title="Notifications" />} />
            <Route path="/reports" element={<ModulePage module="reports" title="Reports & Analytics" />} />
            <Route path="/users" element={<ModulePage module="users" title="System Users & Roles" />} />
            <Route path="/audit-logs" element={<ModulePage module="audit-logs" title="Audit Logs" />} />
            <Route path="/settings" element={<ModulePage module="settings" title="System Settings" />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="*" element={<Shell />} />
    </Routes>
  );
}
