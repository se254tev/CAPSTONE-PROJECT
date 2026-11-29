import { useEffect, useState } from 'react';
import { NavLink, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import {
  Activity, Bell, ChevronLeft, ClipboardCheck, Database, FileBarChart,
  GraduationCap, HeartPulse, LayoutDashboard, LogOut, Menu,
  MessageSquareText, Settings, ShieldCheck, Stethoscope, Tractor,
  Users, X,
} from 'lucide-react';
import { Overview } from './pages/Overview';
import { ModulePage } from './pages/ModulePage';
import { Login } from './pages/Login';
import { api, isApiConfigured } from './services/api';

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
  const navigate = useNavigate();
  const current = navItems.find((item) =>
    item.path === '/' ? location.pathname === '/' : location.pathname.startsWith(item.path),
  );

  function signOut() {
    localStorage.removeItem('mifugocare_access_token');
    navigate('/login', { replace: true });
  }

  return (
    <div className={`app-shell ${collapsed ? 'collapsed' : ''}`}>
      <aside className={`sidebar ${mobileOpen ? 'mobile-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><Tractor size={22} /></div>
          <div className="brand-copy">
            <strong>MifugoCare</strong>
            <span>Admin Console</span>
          </div>
          <button type="button" className="mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X /></button>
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
        <button
          type="button"
          className="collapse-button"
          onClick={() => setCollapsed((value) => !value)}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-expanded={!collapsed}
        >
          <ChevronLeft size={18} />
          <span>{collapsed ? 'Expand' : 'Collapse'}</span>
        </button>
      </aside>

      {mobileOpen && <button className="sidebar-backdrop" onClick={() => setMobileOpen(false)} aria-label="Close navigation" />}

      <div className="main-column">
        <header className="topbar">
          <button
            type="button"
            className="icon-button menu-button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
          ><Menu /></button>
          <div className="breadcrumbs">
            <span>Administration</span>
            <b>/</b>
            <strong>{current?.label ?? 'Page'}</strong>
          </div>
          <div className="topbar-actions">
            <button type="button" className="secondary-button sign-out-button" onClick={signOut}>
              <LogOut size={16} />Sign out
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

function ProtectedDashboard() {
  const [status, setStatus] = useState<'checking' | 'authenticated' | 'unauthenticated' | 'error'>('checking');
  const [attempt, setAttempt] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem('mifugocare_access_token')) {
      setStatus('unauthenticated');
      return;
    }
    if (!isApiConfigured()) {
      setStatus('error');
      return;
    }

    let active = true;
    setStatus('checking');
    api.get('/auth/me')
      .then(() => {
        if (active) setStatus('authenticated');
      })
      .catch(() => {
        if (active) setStatus('error');
      });

    return () => {
      active = false;
    };
  }, [attempt]);

  if (status === 'unauthenticated') return <Navigate to="/login" replace />;
  if (status === 'checking') {
    return <main className="auth-status" role="status">Verifying administrator session...</main>;
  }
  if (status === 'error') {
    return (
      <main className="auth-status">
        <section>
          <h1>Unable to verify administrator session</h1>
          <p>Check the API connection and the <code>GET /auth/me</code> endpoint, then try again.</p>
          <button type="button" className="secondary-button" onClick={() => setAttempt((value) => value + 1)}>Retry</button>
          <button
            type="button"
            className="secondary-button"
            onClick={() => {
              localStorage.removeItem('mifugocare_access_token');
              navigate('/login', { replace: true });
            }}
          >Return to sign in</button>
        </section>
      </main>
    );
  }
  return <Shell />;
}

function LoginRoute() {
  return localStorage.getItem('mifugocare_access_token')
    ? <Navigate to="/" replace />
    : <Login />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginRoute />} />
      <Route path="*" element={<ProtectedDashboard />} />
    </Routes>
  );
}
