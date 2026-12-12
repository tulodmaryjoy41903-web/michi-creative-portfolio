
import { Sparkles, Heart, Palette, Lightbulb } from 'lucide-react';
import './About.css';

const creativeInterests = [
  {
    icon: <Palette size={22} />,
    title: 'Digital Art',
    description: 'Bringing ideas and imagination to life through art.',
    color: 'lavender',
  },
  {
    icon: <Heart size={22} />,
    title: 'Character Creation',
    description: 'Creating characters with their own style and personality.',
    color: 'blush',
  },
  {
    icon: <Sparkles size={22} />,
    title: 'Animation',
    description: 'Exploring ways to make stories and characters move.',
    color: 'mint',
  },
];

function About() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-eyebrow">
            <Sparkles size={15} /> GET TO KNOW ME
          </span>

          <h1>
            A little about
            <span> the artist.</span>
          </h1>

          <p>
            Every artist has a story, and this is where mine begins.
            Welcome to my little creative corner!
          </p>
        </div>

        <div className="about-profile-card">
          <div className="about-photo-placeholder">
            <Palette size={38} />
            <span>Your photo goes here</span>
          </div>
          <div className="about-photo-decoration">✦</div>
        </div>
      </section>

      <section className="about-story">
        <div className="about-section-heading">
          <span className="about-eyebrow">MY STORY</span>
          <h2>Behind the creations</h2>
        </div>

        <div className="about-story-card">
          <div className="about-story-icon">
            <Heart size={25} />
          </div>
          <div>
            <h3>Hello, I'm the artist!</h3>
            <p>
              I'm someone who loves exploring creativity and expressing
              ideas through different forms of art. This portfolio is a
              collection of the things I create, the ideas I explore,
              and the little moments that make my creative journey special.
            </p>
            <p className="about-edit-note">
              This introduction can be changed to tell your own story.
            </p>
          </div>
        </div>
      </section>

      <section className="about-interests">
        <div className="about-section-heading">
          <span className="about-eyebrow">WHAT I LOVE</span>
          <h2>Things I love creating</h2>
          <p>
            Different interests, one big imagination.
          </p>
        </div>

        <div className="about-interest-grid">
          {creativeInterests.map((item) => (
            <article
              className={`about-interest-card ${item.color}`}
              key={item.title}
            >
              <div className="about-interest-icon">
                {item.icon}
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-quote">
        <Lightbulb size={25} />
        <p>
          “Creativity is not about being perfect.
          It's about having the courage to create.”
        </p>
        <span>A LITTLE REMINDER TO MYSELF</span>
      </section>
    </main>
  );
}

export default About;
