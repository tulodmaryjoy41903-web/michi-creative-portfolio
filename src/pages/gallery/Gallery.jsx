
import { useState } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import './Gallery.css';



function Gallery({ categories = [], creations = [] }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [visibleCount, setVisibleCount] = useState(9);
  
  const publishedWorks = creations.filter(
    (work) => work.status === 'published'
  );
  
  const galleryCategories = [
  {
    id: 'all',
    name: 'All Creations',
    description: 'A little collection of everything I create.',
  },
  ...categories.map((category) => ({
    id: category.name,
    name: category.name,
    description: category.description,
  })),
];
  
  const filteredWorks =
    activeCategory === 'all' ?
    publishedWorks :
    publishedWorks.filter(
      (work) => work.category === activeCategory
    );
  
  const visibleWorks = filteredWorks.slice(0, visibleCount);
  

  return (
    <main className="gallery-page">
      <section className="gallery-heading">
        <span className="gallery-eyebrow">
          <Sparkles size={15} /> A LITTLE WORLD OF CREATIVITY
        </span>

        <h1>My Creative <span>Collection.</span></h1>

        <p>
          Every piece has a story, and every creation
          is a little part of me.
        </p>
      </section>

      <section className="gallery-content">
        <div className="gallery-section-title">
          <div>
            <span>EXPLORE MY WORKS</span>
            <h2>Things I've created</h2>
          </div>
          <span className="work-count">
            {filteredWorks.length} works
          </span>
        </div>

        <div className="category-filters">
          {galleryCategories.map((category) => (
            <button
              key={category.id}
              className={
                activeCategory === category.id ? 'active' : ''
              }
              onClick={() => {
  setActiveCategory(category.id);
  setVisibleCount(9);
}}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="category-description">
          <p>
            {galleryCategories.find(
              (category) => category.id === activeCategory
            )?.description}
          </p>
        </div>

        <div className="works-grid">
          {visibleWorks.map((work) => (
            <article className="work-card" key={work.id}>
              <div className="work-image">
{work.isVideo ? (
  <video
    src={work.preview}
    controls
    playsInline
    preload="metadata"
  />
) : (
  <img
    src={work.preview}
    alt={work.title}
    loading="lazy"
  />
)}
<span className="work-type">
  {work.isVideo ? 'Video' : work.category}
</span>
              </div>

              <div className="work-info">
                <div>
                  <h3>{work.title}</h3>
<p>{work.description || work.category}</p>
                </div>
                <ArrowUpRight size={20} />
              </div>
            </article>
          ))}
        </div>
        {visibleCount < filteredWorks.length && (
  <div className="gallery-load-more">
    <button
      type="button"
      onClick={() => setVisibleCount((previous) => previous + 9)}
    >
      Load More
    </button>
  </div>
)}

        {filteredWorks.length === 0 && (
          <div className="empty-gallery">
            <Sparkles size={30} />
            <h3>Something wonderful is coming!</h3>
            <p>No creations in this category just yet.</p>
          </div>
        )}
      </section>
    </main>
  );
}

export default Gallery;
