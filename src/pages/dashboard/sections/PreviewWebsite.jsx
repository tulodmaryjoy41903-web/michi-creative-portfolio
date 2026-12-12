
import {
  Eye,
  Image,
  Video,
  Sparkles,
  ExternalLink,
} from 'lucide-react';

function PreviewWebsite({ creations = [], categories = [] }) {
  const publishedCreations = creations.filter(
    (item) => item.status === 'published'
  );

  const publishedCategories = categories.filter(
    (category) => !category.archived
  );

  return (
    <section className="website-preview-section">
      <div className="creations-heading">
        <div className="creations-heading-text">
          <span className="creations-eyebrow">
            <Eye size={13} />
            WEBSITE PREVIEW
          </span>
          <h1>Preview My Website</h1>
          <p>Take a look at how your creative portfolio could appear to visitors.</p>
        </div>
      </div>

      <div className="preview-notice">
        <Eye size={18} />
        <div>
          <strong>Preview Mode</strong>
          <p>
            This is a preview of your current portfolio content.
            It is not yet your live public website.
          </p>
        </div>
      </div>

      <div className="preview-browser">
        <div className="preview-browser-bar">
          <div className="preview-browser-dots">
            <span />
            <span />
            <span />
          </div>
          <div className="preview-browser-address">
            your-creative-portfolio.com
          </div>
        </div>

        <div className="preview-website-content">
          <header className="preview-website-header">
            <div className="preview-website-brand">
              <Sparkles size={19} />
              <span>My Creative Space</span>
            </div>

            <nav>
              <span>Home</span>
              <span>My Works</span>
              <span>About Me</span>
            </nav>
          </header>

          <section className="preview-hero">
            <span className="preview-hero-label">
              A LITTLE WORLD OF CREATIVITY
            </span>
            <h2>Every creation tells a story.</h2>
            <p>
              Welcome to my creative space, where ideas,
              imagination, and little moments come to life.
            </p>
            <span className="preview-hero-link">Explore My Works ↓</span>
          </section>

          <section className="preview-category-section">
            <div className="preview-section-heading">
              <span>EXPLORE</span>
              <h2>My Creative World</h2>
            </div>

            {publishedCategories.length > 0 ? (
              <div className="preview-category-list">
                {publishedCategories.map((category) => (
                  <div
                    className="preview-category-item"
                    key={category.id}
                    style={{ backgroundColor: category.color }}
                  >
                    {category.name}
                  </div>
                ))}
              </div>
            ) : (
              <p className="preview-empty-text">
                Your creative categories will appear here.
              </p>
            )}
          </section>

          <section className="preview-works-section">
            <div className="preview-section-heading">
              <span>A COLLECTION OF MY WORK</span>
              <h2>Featured Creations</h2>
            </div>

            {publishedCreations.length > 0 ? (
              <div className="preview-works-grid">
                {publishedCreations.map((item) => (
                  <article className="preview-work-card" key={item.id}>
                    <div className="preview-work-media">
                      {item.isVideo ? (
                        <video
                          src={item.preview}
                          muted
                          playsInline
                          preload="metadata"
                        />
                      ) : (
                        <img src={item.preview} alt={item.title} />
                      )}

                      <span className="preview-work-type">
                        {item.isVideo ? (
                          <Video size={13} />
                        ) : (
                          <Image size={13} />
                        )}
                        {item.isVideo ? 'Video' : 'Artwork'}
                      </span>
                    </div>

                    <div className="preview-work-info">
                      <span>{item.category}</span>
                      <h3>{item.title}</h3>
                      {item.description && <p>{item.description}</p>}
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="preview-works-empty">
                <Image size={30} />
                <h3>Your creations will appear here.</h3>
                <p>
                  Publish your first creation to see it in your portfolio preview.
                </p>
              </div>
            )}
          </section>

          <footer className="preview-website-footer">
            <Sparkles size={16} />
            <p>Made with creativity and a little imagination.</p>
          </footer>
        </div>
      </div>
    </section>
  );
}

export default PreviewWebsite;
