import { BarChart3, BookOpenCheck, FileSpreadsheet, LayoutDashboard, Newspaper, Settings, ShieldCheck, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { firebaseConfigured } from '../lib/firebase';

const items = [
  { icon: LayoutDashboard, label: 'Dashboard', detail: 'Overview of platform activity' },
  { icon: BookOpenCheck, label: 'Question bank', detail: 'Create and organise exam questions' },
  { icon: FileSpreadsheet, label: 'Tests & test series', detail: 'Prepare mock tests and practice sets' },
  { icon: Newspaper, label: 'Study content', detail: 'Manage notes and current affairs' },
  { icon: Users, label: 'Students', detail: 'Manage student accounts and access' },
  { icon: BarChart3, label: 'Reports & analytics', detail: 'Monitor learning and business metrics' },
  { icon: Settings, label: 'Settings', detail: 'Configure platform preferences' }
];

export default function AdminApp() {
  return (
    <main className="admin-layout">
      <aside className="admin-sidebar">
        <Link className="brand admin-brand" to="/"><span className="brand-mark">I</span> InSimple MPSC</Link>
        <span className="sidebar-label">ADMIN WORKSPACE</span>
        {items.map(({icon: Icon, label}) => <div className="sidebar-item" key={label}><Icon size={18}/>{label}</div>)}
        <Link className="back-link" to="/">← Student app preview</Link>
      </aside>
      <section className="admin-main">
        <header className="admin-top"><div><span className="eyebrow">CONTROL CENTRE</span><h1>Admin CMS</h1></div><span className="admin-pill"><ShieldCheck size={15}/> Admin preview</span></header>
        <div className="notice"><ShieldCheck size={18}/> Preview only: administrative sign-in and permissions are not implemented. Do not use this page to manage real student data yet.</div>
        {!firebaseConfigured && <div className="notice notice-warm">Firebase connection is pending. Configure it during the Firebase setup step.</div>}
        <div className="admin-welcome"><div><span className="eyebrow">WELCOME TO YOUR WORKSPACE</span><h2>Manage your learning platform.</h2><p>One place to organise questions, tests, learning resources and student experience.</p></div><div className="welcome-icon"><LayoutDashboard size={42}/></div></div>
        <div className="admin-stats">
          <article><span>Registered students</span><strong>—</strong><small>Connect Firebase to display data</small></article>
          <article><span>Question bank</span><strong>—</strong><small>Question management not yet enabled</small></article>
          <article><span>Published tests</span><strong>—</strong><small>Test manager not yet enabled</small></article>
          <article><span>Revenue</span><strong>—</strong><small>Payment integration not yet enabled</small></article>
        </div>
        <h2 className="admin-section-title">Management modules</h2>
        <div className="admin-module-grid">{items.slice(1).map(({icon: Icon, label, detail}) => <article className="admin-module" key={label}><Icon/><h3>{label}</h3><p>{detail}</p><span>Planned module</span></article>)}</div>
      </section>
    </main>
  );
}
