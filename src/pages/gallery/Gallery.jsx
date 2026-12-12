
import { useState } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import './Gallery.css';

const sampleCategories = [
  {
    id: 'all',
    name: 'All Creations',
    description: 'A little collection of everything I create.',
  },
  {
    id: 'digital-art',
    name: 'Digital Art',
    description: 'Illustrations, drawings, and colorful ideas.',
  },
  {
    id: 'gacha',
    name: 'Gacha Creations',
    description: 'Characters, edits, and stories made with Gacha.',
  },
  {
    id: 'animation',
    name: 'Animation',
    description: 'Little movements and stories brought to life.',
  },
];

const sampleWorks = [
  {
    id: 1,
    title: 'A Little Daydream',
    category: 'digital-art',
    type: 'Digital Illustration',
    image: '',
  },
  {
    id: 2,
    title: 'My Character',
    category: 'gacha',
    type: 'Character Design',
    image: '',
  },
  {
    id: 3,
    title: 'A Story in Motion',
    category: 'animation',
    type: 'Animation',
    image: '',
  },
];

function Gallery() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredWorks =
    activeCategory === 'all'
      ? sampleWorks
      : sampleWorks.filter(
          (work) => work.category === activeCategory
        );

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
          {sampleCategories.map((category) => (
            <button
              key={category.id}
              className={
                activeCategory === category.id ? 'active' : ''
              }
              onClick={() => setActiveCategory(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="category-description">
          <p>
            {sampleCategories.find(
              (category) => category.id === activeCategory
            )?.description}
          </p>
        </div>

        <div className="works-grid">
          {filteredWorks.map((work) => (
            <article className="work-card" key={work.id}>
              <div className="work-image">
                {work.image ? (
                  <img src={work.image} alt={work.title} />
                ) : (
                  <div className="image-placeholder">
                    <Sparkles size={28} />
                    <span>Artwork preview</span>
                  </div>
                )}
                <span className="work-type">{work.type}</span>
              </div>

              <div className="work-info">
                <div>
                  <h3>{work.title}</h3>
                  <p>{work.type}</p>
                </div>
                <ArrowUpRight size={20} />
              </div>
            </article>
          ))}
        </div>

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
