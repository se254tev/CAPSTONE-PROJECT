import {
  Activity, AlertTriangle, CalendarCheck, CheckCircle2, Database,
  HeartPulse, MessageSquareText, Plus, Tractor, Users, Wifi,
} from 'lucide-react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { isApiConfigured } from '../services/api';

const summaryCards = [
  { label: 'Registered farmers', icon: Users, color: 'green' },
  { label: 'Registered goats', icon: Tractor, color: 'emerald' },
  { label: 'Disease scans', icon: HeartPulse, color: 'blue' },
  { label: 'Suspected cases', icon: AlertTriangle, color: 'amber' },
  { label: 'Healthy assessments', icon: CheckCircle2, color: 'teal' },
  { label: 'Active veterinarians', icon: Activity, color: 'violet' },
  { label: 'Pending interventions', icon: CalendarCheck, color: 'rose' },
  { label: 'SMS / USSD interactions', icon: MessageSquareText, color: 'cyan' },
];

export function Overview() {
  const configured = isApiConfigured();

  return (
    <div className="page-stack">
      <div className="page-heading">
        <div><h1>Overview</h1><p>System-wide performance and livestock health monitoring</p></div>
        <button className="primary-button"><Plus size={18} />Quick action</button>
      </div>

      <section className="summary-grid">
        {summaryCards.map(({ label, icon: Icon, color }) => (
          <article className="stat-card" key={label}>
            <div className={`stat-icon ${color}`}><Icon size={20} /></div>
            <div className="stat-copy"><span>{label}</span><strong>—</strong><small>{configured ? 'Awaiting data' : 'Unavailable'}</small></div>
          </article>
        ))}
      </section>

      <section className="overview-grid">
        <article className="panel chart-panel wide">
          <div className="panel-heading"><div><h2>Disease detection trends</h2><p>Monthly detection activity</p></div><button className="period-button">Last 6 months</button></div>
          {configured ? (
            <div className="chart-empty">
              <div className="fake-chart-grid" />
              <p>No detection data has been retrieved</p>
            </div>
          ) : (
            <BackendUnavailable compact />
          )}
        </article>

        <article className="panel system-panel">
          <div className="panel-heading"><div><h2>System health</h2><p>Service availability</p></div></div>
          <StatusRow icon={<Wifi size={17} />} label="Backend API" value={configured ? 'Unverified' : 'Not configured'} tone={configured ? 'warning' : 'danger'} />
          <StatusRow icon={<Database size={17} />} label="Database" value="Unknown" />
          <StatusRow icon={<Activity size={17} />} label="AI model" value="Unknown" />
          <StatusRow icon={<MessageSquareText size={17} />} label="SMS / USSD" value="Unknown" />
        </article>

        <article className="panel chart-panel">
          <div className="panel-heading"><div><h2>Cases by disease</h2><p>Confirmed and suspected records</p></div></div>
          {configured ? <ChartPlaceholder /> : <BackendUnavailable compact />}
        </article>

        <article className="panel chart-panel">
          <div className="panel-heading"><div><h2>Recent activity</h2><p>Latest system events</p></div></div>
          {configured ? <ChartPlaceholder text="No recent activity" /> : <BackendUnavailable compact />}
        </article>
      </section>
    </div>
  );
}

function StatusRow({ icon, label, value, tone = 'neutral' }: { icon: React.ReactNode; label: string; value: string; tone?: string }) {
  return <div className="status-row"><div className="status-label">{icon}<span>{label}</span></div><strong className={tone}><i />{value}</strong></div>;
}

function BackendUnavailable({ compact = false }: { compact?: boolean }) {
  return <div className={`backend-unavailable ${compact ? 'compact' : ''}`}><Wifi size={22} /><strong>Backend unavailable</strong><span>Configure VITE_API_BASE_URL to retrieve live information.</span></div>;
}

function ChartPlaceholder({ text = 'No chart data available' }: { text?: string }) {
  return (
    <div className="chart-empty">
      <div className="fake-chart-grid" />
      <p>{text}</p>
    </div>
  );
}
