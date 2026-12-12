
import {
  Palette,
  Tags,
  BookHeart,
  Image,
  Clock3,
  Plus,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';

function Overview({ onNavigate }) {
  return (
    <>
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

          <button onClick={() => onNavigate('add-work')}>
            <div className="dashboard-action-icon lavender">
              <Plus size={19} />
            </div>
            <span>
              <strong>Add a new creation</strong>
              <small>Share something you've made</small>
            </span>
            <ArrowUpRight size={17} />
          </button>

          <button onClick={() => onNavigate('categories')}>
            <div className="dashboard-action-icon blush">
              <Tags size={19} />
            </div>
            <span>
              <strong>Manage categories</strong>
              <small>Organize your gallery</small>
            </span>
            <ArrowUpRight size={17} />
          </button>

          <button onClick={() => onNavigate('journey')}>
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
              <BookHeart size={27} />
            </div>
            <strong>Your creative space is waiting!</strong>
            <p>
              Your latest creations and updates will appear here
              once you start adding them.
            </p>
          </div>
        </div>
      </section>

      <footer className="dashboard-footer">
        Made with creativity and a little bit of magic <span>✦</span>
      </footer>
    </>
  );
}

export default Overview;
