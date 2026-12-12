
import { useState } from 'react';
import { Sparkles, CalendarDays, Heart, Plus, ArrowDown } from 'lucide-react';
import './Journey.css';

const milestones = [
  {
    id: 1,
    date: 'A NEW BEGINNING',
    title: 'My Creative Journey Begins',
    description:
      'Every creative journey starts with an idea. This is a space to remember the little beginnings and the courage to try something new.',
    category: 'Beginning',
    color: 'lavender',
  },
  {
    id: 2,
    date: 'A MOMENT TO REMEMBER',
    title: 'Discovering My Creative Style',
    description:
      'Exploring different ideas, experimenting with styles, and discovering the kinds of things I love to create.',
    category: 'Exploration',
    color: 'blush',
  },
  {
    id: 3,
    date: 'ALWAYS LEARNING',
    title: 'Growing Through Creativity',
    description:
      'Every artwork, experiment, and new project is another opportunity to learn something along the way.',
    category: 'Growth',
    color: 'mint',
  },
];

function Journey() {
  const [activeMilestone, setActiveMilestone] = useState(null);

  return (
    <main className="journey-page">
      <section className="journey-hero">
        <span className="journey-eyebrow">
          <Sparkles size={15} /> MY CREATIVE TIMELINE
        </span>

        <h1>
          Every step is part
          <span> of my story.</span>
        </h1>

        <p>
          A collection of little beginnings, new discoveries,
          and creative moments worth remembering.
        </p>

        <div className="journey-scroll">
          <ArrowDown size={17} />
          <span>EXPLORE MY JOURNEY</span>
        </div>
      </section>

      <section className="journey-timeline-section">
        <div className="journey-section-heading">
          <span className="journey-eyebrow">THE LITTLE MOMENTS</span>
          <h2>My journey so far</h2>
          <p>
            Every milestone tells a little story about growth.
          </p>
        </div>

        <div className="journey-timeline">
          {milestones.map((item, index) => (
            <article
              className={`journey-item ${index % 2 === 0 ? 'left' : 'right'}`}
              key={item.id}
            >
              <div className="journey-dot">
                <Sparkles size={15} />
              </div>

              <div className={`journey-card ${item.color}`}>
                <span className="journey-date">
                  <CalendarDays size={13} />
                  {item.date}
                </span>

                <span className="journey-category">
                  {item.category}
                </span>

                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <button
                  className="journey-read-more"
                  onClick={() =>
                    setActiveMilestone(
                      activeMilestone === item.id ? null : item.id
                    )
                  }
                >
                  {activeMilestone === item.id ? 'Show less' : 'A little reminder'}
                  <Heart size={14} />
                </button>

                {activeMilestone === item.id && (
                  <div className="journey-extra">
                    Every small step matters. Keep creating,
                    experimenting, and enjoying the process.
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="journey-ending">
        <div className="journey-ending-icon">
          <Plus size={25} />
        </div>
        <h2>And this is only the beginning.</h2>
        <p>
          There are still so many ideas to explore,
          stories to tell, and creations waiting to happen.
        </p>
        <span>MORE MEMORIES TO COME ✦</span>
      </section>
    </main>
  );
}

export default Journey;
