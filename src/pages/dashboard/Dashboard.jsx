
import { useState } from 'react';
import {
  LayoutDashboard,
  Palette,
  FolderHeart,
  Tags,
  BookHeart,
  UserRound,
  Eye,
  Plus,
  Menu,
  X,
  Sparkles,
  ArrowUpRight,
  Image,
  Clock3,
} from 'lucide-react';
import './Dashboard.css';

const menuItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'add-work', label: 'Add My Work', icon: Plus },
  { id: 'creations', label: 'My Creations', icon: FolderHeart },
  { id: 'categories', label: 'My Categories', icon: Tags },
  { id: 'journey', label: 'My Art Journey', icon: BookHeart },
  { id: 'profile', label: 'My Profile', icon: UserRound },
];

function Dashboard() {
  const [activeSection, setActiveSection] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="dashboard-layout">
      {sidebarOpen && (
        <button
          className="dashboard-overlay"
          aria-label="Close menu"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`dashboard-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="dashboard-brand">
          <div className="dashboard-brand-icon">
            <Sparkles size={21} />
          </div>
          <div>
            <h2>Creative Space</h2>
            <span>ARTIST WORKSPACE</span>
          </div>
          <button
            className="dashboard-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <div className="dashboard-menu-label">WORKSPACE</div>

        <nav className="dashboard-nav">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                className={`dashboard-nav-item ${
                  activeSection === item.id ? 'active' : ''
                }`}
                onClick={() => {
                  setActiveSection(item.id);
                  setSidebarOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="dashboard-sidebar-bottom">
          <div className="dashboard-sidebar-note">
            <Sparkles size={18} />
            <p>Your creativity has no limits. Keep creating!</p>
          </div>
          <span className="dashboard-version">MY CREATIVE SPACE · 01</span>
        </div>
      </aside>

      <div className="dashboard-main">
        <header className="dashboard-header">
          <button
            className="dashboard-menu-toggle"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>

          <div className="dashboard-header-title">
            <span>MY CREATIVE WORKSPACE</span>
            <h2>Welcome back, Artist! ✨</h2>
          </div>

          <button
            className="dashboard-preview-button"
            onClick={() => window.open('/', '_blank')}
          >
            <Eye size={17} />
            <span>View Website</span>
            <ArrowUpRight size={15} />
          </button>
        </header>

        <main className="dashboard-content">
          <section className="dashboard-welcome">
            <div>
              <span className="dashboard-welcome-label">
                <Sparkles size={14} /> YOUR LITTLE CREATIVE CORNER
              </span>
              <h1>Make room for more ideas.</h1>
              <p>
                Manage your creations, organize your projects,
                and keep track of your creative journey.
              </p>
            </div>
            <div className="dashboard-welcome-art">
              <Palette size={55} strokeWidth={1.3} />
              <span>✦</span>
            </div>
          </section>

          <section className="dashboard-overview-heading">
            <div>
              <h2>Workspace overview</h2>
              <p>A little look at your creative space.</p>
            </div>
          </section>

          <section className="dashboard-stats">
            <article className="dashboard-stat-card lavender">
              <div className="dashboard-stat-icon">
                <Image size={21} />
              </div>
              <span>Total creations</span>
              <strong>0</strong>
              <small>Start adding your artwork</small>
            </article>

            <article className="dashboard-stat-card blush">
              <div className="dashboard-stat-icon">
                <Tags size={21} />
              </div>
              <span>Categories</span>
              <strong>0</strong>
              <small>Organize your creative work</small>
            </article>

            <article className="dashboard-stat-card mint">
              <div className="dashboard-stat-icon">
                <BookHeart size={21} />
              </div>
              <span>Journey milestones</span>
              <strong>0</strong>
              <small>Record your little achievements</small>
            </article>
          </section>

          <section className="dashboard-bottom-grid">
            <div className="dashboard-panel dashboard-quick-actions">
              <div className="dashboard-panel-heading">
                <div>
                  <h3>Quick actions</h3>
                  <p>What would you like to do today?</p>
                </div>
                <Sparkles size={19} />
              </div>

              <button onClick={() => setActiveSection('add-work')}>
                <div className="dashboard-action-icon lavender">
                  <Plus size={19} />
                </div>
                <span>
                  <strong>Add a new creation</strong>
                  <small>Share something you've made</small>
                </span>
                <ArrowUpRight size={17} />
              </button>

              <button onClick={() => setActiveSection('categories')}>
                <div className="dashboard-action-icon blush">
                  <Tags size={19} />
                </div>
                <span>
                  <strong>Manage categories</strong>
                  <small>Organize your gallery</small>
                </span>
                <ArrowUpRight size={17} />
              </button>

              <button onClick={() => setActiveSection('journey')}>
                <div className="dashboard-action-icon mint">
                  <BookHeart size={19} />
                </div>
                <span>
                  <strong>Add a milestone</strong>
                  <small>Save a special moment</small>
                </span>
                <ArrowUpRight size={17} />
              </button>
            </div>

            <div className="dashboard-panel dashboard-recent">
              <div className="dashboard-panel-heading">
                <div>
                  <h3>Recent activity</h3>
                  <p>Your latest creative updates.</p>
                </div>
                <Clock3 size={19} />
              </div>

              <div className="dashboard-empty">
                <div>
                  <FolderHeart size={27} />
                </div>
                <strong>Your creative space is waiting!</strong>
                <p>
                  Your latest creations and updates will
                  appear here once you start adding them.
                </p>
              </div>
            </div>
          </section>

          <footer className="dashboard-footer">
            Made with creativity and a little bit of magic <span>✦</span>
          </footer>
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
