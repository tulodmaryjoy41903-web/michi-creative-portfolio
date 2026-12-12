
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
import Overview from './sections/Overview';
import AddWork from './sections/AddWork';
import Categories from './sections/Categories';
import { initialCategories } from './sections/categoryData';
import MyCreations from './sections/MyCreations';
import ArtJourney from './sections/ArtJourney';
import Profile from './sections/Profile';
import PreviewWebsite from './sections/PreviewWebsite';

const menuItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'add-work', label: 'Add My Work', icon: Plus },
  { id: 'creations', label: 'My Creations', icon: FolderHeart },
  { id: 'categories', label: 'My Categories', icon: Tags },
  { id: 'journey', label: 'My Art Journey', icon: BookHeart },
  { id: 'profile', label: 'My Profile', icon: UserRound },
  { id: 'preview', label: 'Preview Website', icon: Eye },
];

function Dashboard() {
  const [activeSection, setActiveSection] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [categories, setCategories] = useState(initialCategories);
  const [creations, setCreations] = useState([]);
  
  const [profile, setProfile] = useState({
  name: '',
  introduction: '',
  about: '',
  interests: '',
  tiktok: '',
  facebook: '',
  website: '',
});

const [profilePhoto, setProfilePhoto] = useState('');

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
  {activeSection === 'overview' ? (
    <Overview onNavigate={setActiveSection} />
): activeSection === 'add-work' ? (
<AddWork
  categories={categories}
  creations={creations}
  setCreations={setCreations}
/>
): activeSection === 'categories' ? (
    <Categories
    categories={categories}
    setCategories={setCategories}
  />
  ) : activeSection === 'creations' ? (
    <MyCreations
    creations={creations}
    setCreations={setCreations}
  />
): activeSection === 'journey' ? (
    <ArtJourney />
): activeSection === 'profile' ? (
    <Profile
    profile={profile}
    setProfile={setProfile}
    profilePhoto={profilePhoto}
    setProfilePhoto={setProfilePhoto}
  />
  ) : activeSection === 'preview' ? (
<PreviewWebsite
  creations={creations}
  categories={categories}
  profile={profile}
  profilePhoto={profilePhoto}
/>
  ) : (
    <section className="dashboard-coming-soon">
      <Sparkles size={35} />
      <h1>
        {menuItems.find((item) => item.id === activeSection)?.label}
      </h1>
      <p>
        This section is getting ready for your creative ideas.
      </p>
      <button onClick={() => setActiveSection('overview')}>
        Back to Overview
      </button>
    </section>
  )}
</main>
      </div>
    </div>
  );
}

export default Dashboard;
