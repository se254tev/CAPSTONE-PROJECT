import { Download, Filter, Plus, Search } from 'lucide-react';
import { isApiConfigured } from '../services/api';

const descriptions: Record<string, string> = {
  farmers: 'Register, manage, and review farmer accounts and livestock ownership.',
  goats: 'Maintain livestock records, health history, and veterinary interventions.',
  'disease-detection': 'Review AI predictions separately from veterinary confirmation.',
  'ai-models': 'Deploy, monitor, and roll back disease prediction model versions.',
  veterinarians: 'Manage officers, assignments, and case investigations.',
  'knowledge-base': 'Publish multilingual disease symptoms, prevention, and treatment guidance.',
  'educational-content': 'Create, schedule, and manage livestock health content.',
  communications: 'Monitor USSD and SMS activity, templates, and delivery status.',
  notifications: 'Manage alerts, announcements, and notification delivery.',
  reports: 'Filter and export farmer, livestock, disease, and service reports.',
  users: 'Configure system roles and role-based permissions.',
  'audit-logs': 'Review protected records of administrative activity.',
  settings: 'Configure application services and operational preferences.',
};

export function ModulePage({ module, title }: { module: string; title: string }) {
  const apiConfigured = isApiConfigured();
  const actionLabel = module === 'reports' ? 'Generate report'
    : module === 'users' ? 'Add user'
    : module === 'communications' ? 'New template'
    : module === 'settings' ? null
    : module === 'audit-logs' ? null
    : 'Add new';

  return (
    <div className="page-stack">
      <div className="page-heading">
        <div><h1>{title}</h1><p>{descriptions[module]}</p></div>
        {actionLabel && (
          <button
            type="button"
            className="primary-button"
            disabled
            title="Unavailable: this module has no implemented API operation."
          ><Plus size={18} />{actionLabel}</button>
        )}
      </div>

      <div className="panel toolbar">
        <label className="table-search">
          <Search size={17} />
          <input disabled placeholder={`Search ${title.toLowerCase()} (unavailable)`} aria-label={`Search ${title.toLowerCase()} (unavailable)`} />
        </label>
        <button type="button" className="secondary-button" disabled title="Unavailable until this module has a data endpoint."><Filter size={16} />Filters</button>
        {module !== 'settings' && module !== 'audit-logs' && (
          <button type="button" className="secondary-button" disabled title="Unavailable until this module has an export endpoint."><Download size={16} />Export</button>
        )}
      </div>
      <p className="module-status" role="status">
        Search, filtering, and module actions are unavailable until this module is connected to implemented API endpoints.
      </p>

      <div className="panel empty-table" role="status">
        <div className="empty-icon">{apiConfigured ? <DatabaseIcon /> : <WifiOffIcon />}</div>
        <h2>{apiConfigured ? 'Module API integration unavailable' : 'Backend not configured'}</h2>
        <p>
          {apiConfigured
            ? 'An API base URL is configured, but this module does not yet request or display backend records.'
            : <>Set <code>VITE_API_BASE_URL</code> to configure the API. This module also needs its backend endpoints implemented.</>}
        </p>
      </div>
    </div>
  );
}

function DatabaseIcon() {
  return <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><ellipse cx="12" cy="5" rx="7" ry="3"/><path d="M5 5v6c0 1.7 3.1 3 7 3s7-1.3 7-3V5"/><path d="M5 11v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/></svg>;
}

function WifiOffIcon() {
  return <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m2 2 20 20M8.5 8.5A9.8 9.8 0 0 1 12 8c3.1 0 5.9 1.2 8 3M5 11c.8-.8 1.7-1.4 2.7-1.8M8.5 14.5A5 5 0 0 1 12 13c1.1 0 2.1.3 3 .9M12 17h.01"/></svg>;
}
