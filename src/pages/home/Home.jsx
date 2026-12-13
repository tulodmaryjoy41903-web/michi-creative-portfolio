import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Heart, Palette } from 'lucide-react';
import './Home.css';

function Home({
  preview = false,
  profile = {},
  featuredWorks = [],
}) {
  
  const [activeWorkIndex, setActiveWorkIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

useEffect(() => {
  if (!preview || featuredWorks.length < 2) return;
  
  const timer = window.setInterval(() => {
    setIsFading(true);
    
    window.setTimeout(() => {
      setActiveWorkIndex((previous) =>
        (previous + 1) % featuredWorks.length
      );
      
      setIsFading(false);
    }, 350);
  }, 4500);
  
  return () => window.clearInterval(timer);
}, [preview, featuredWorks.length]);

const safeActiveIndex = featuredWorks.length
  ? activeWorkIndex % featuredWorks.length
  : 0;

const displayedWorks = featuredWorks.length > 0
  ? Array.from(
      { length: Math.min(featuredWorks.length, 3) },
      (_, index) =>
        featuredWorks[
          (safeActiveIndex + index) % featuredWorks.length
        ]
    )
  : [];
  
  const PageLink = ({ to, className, children }) =>
    preview ? (
      <span className={className}>{children}</span>
    ) : (
      <Link to={to} className={className}>
        {children}
      </Link>
    );
  return (
    <main className="home-page">

      <section className="hero-section">
        <div className="hero-content">
          <span className="eyebrow">
            <Sparkles size={15} />
            A LITTLE WORLD OF CREATIVITY
          </span>

<h1>
  {preview && profile.name
    ? `Welcome, ${profile.name}!`
    : (
      <>
        Every creation
        <br />
        has a <span>story.</span>
      </>
    )}
</h1>

<p>
  {preview && profile.introduction
    ? profile.introduction
    : 'Welcome to my creative space! A place where imagination comes to life through art, characters, stories, and little experiments.'}
</p>

          <div className="hero-actions">
            <PageLink to="/gallery" className="primary-button">
              Explore My Works <ArrowRight size={17} />
            </PageLink>

            <PageLink to="/about" className="secondary-button">
              Get to Know Me
            </PageLink>
          </div>

          <div className="hero-note">
            <Heart size={15} />
            Made with imagination and a little bit of magic.
          </div>
        </div>



<div className={`hero-art ${preview ? 'preview-hero-art' : ''}`}>
  <div className="art-decoration decoration-one">✦</div>
  <div className="art-decoration decoration-two">✧</div>

  {preview && displayedWorks.length > 1 && (
<div className={`art-side-card art-side-left ${isFading ? 'artwork-fading' : ''}`}>
      <div className="art-placeholder">
        <img
          src={displayedWorks[1].preview}
          alt={displayedWorks[1].title}
        />
      </div>
    </div>
  )}

  {preview && displayedWorks.length > 2 && (
<div className={`art-side-card art-side-right ${isFading ? 'artwork-fading' : ''}`}>
      <div className="art-placeholder">
        <img
          src={displayedWorks[2].preview}
          alt={displayedWorks[2].title}
        />
      </div>
    </div>
  )}

<div className={`art-main-card ${isFading ? 'artwork-fading' : ''}`}>
    <div className="art-placeholder">
      {preview && displayedWorks.length > 0 ? (
        <img
          src={displayedWorks[0].preview}
          alt={displayedWorks[0].title}
        />
      ) : (
        <>
          <Palette size={45} />
          <span>Your artwork goes here</span>
        </>
      )}
    </div>

    <div className="art-card-caption">
      <div>
        <strong>
          {preview && displayedWorks.length > 0
            ? displayedWorks[0].title
            : 'A world of ideas'}
        </strong>
        <span>
          {preview && displayedWorks.length > 0
            ? displayedWorks[0].category
            : 'Creative collection'}
        </span>
      </div>
      <Sparkles size={22} />
    </div>
  </div>

  <div className="floating-note note-one">
    <span>🎨</span> Creating
  </div>

  <div className="floating-note note-two">
    <span>💜</span> Imagining
  </div>
</div>


      </section>

      <section className="welcome-section">
        <div className="section-heading">
          <span className="section-label">EXPLORE MY WORLD</span>
          <h2>A little bit of everything I create.</h2>
          <p>
            From characters to illustrations, every piece
            represents a part of my imagination.
          </p>
        </div>

        <div className="explore-grid">
          <PageLink to="/gallery" className="explore-card card-pink">
            <span className="explore-icon">🖌️</span>
            <h3>My Works</h3>
            <p>Discover my artworks, characters, and creative projects.</p>
            <span className="explore-link">
              Explore collection <ArrowRight size={16} />
            </span>
          </PageLink>

          <PageLink to="/about" className="explore-card card-purple">
            <span className="explore-icon">🌷</span>
            <h3>About Me</h3>
            <p>Get to know the person and imagination behind the creations.</p>
            <span className="explore-link">
              Get to know me <ArrowRight size={16} />
            </span>
          </PageLink>

          <PageLink to="/journey" className="explore-card card-mint">
            <span className="explore-icon">✨</span>
            <h3>My Journey</h3>
            <p>Little milestones, new discoveries, and creative growth.</p>
            <span className="explore-link">
              See my journey <ArrowRight size={16} />
            </span>
          </PageLink>
        </div>
      </section>

      <section className="home-ending">
        <Sparkles size={23} />
        <h2>There's always something new to create.</h2>
        <p>Thank you for being part of my creative journey.</p>
        <PageLink to="/gallery" className="ending-link">
          Discover my creations <ArrowRight size={17} />
        </PageLink>
      </section>

    </main>
  );
}

export default Home;
