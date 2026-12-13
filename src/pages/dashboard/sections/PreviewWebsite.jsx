
import { Eye } from 'lucide-react';
import Home from '../../home/Home';

function PreviewWebsite({ profile, creations = [] }) {
  const featuredWorks = [...creations]
  .filter(
    (item) => item.status === 'published' && !item.isVideo
  )
  .reverse()
  .slice(0, 3);
  return (
    <section className="website-preview-section">
      <div className="creations-heading">
        <div className="creations-heading-text">
          <span className="creations-eyebrow">
            <Eye size={13} />
            WEBSITE PREVIEW
          </span>
          <h1>Preview My Website</h1>
          <p>
            See how your homepage looks to visitors.
          </p>
        </div>
      </div>

      <div className="preview-notice">
        <Eye size={18} />
        <div>
          <strong>Preview Mode</strong>
          <p>
            You're viewing the actual homepage design.
            This is not yet your live public website.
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
<Home
  preview
  profile={profile}
  featuredWorks={featuredWorks}
/>
        </div>
      </div>
    </section>
  );
}

export default PreviewWebsite;
