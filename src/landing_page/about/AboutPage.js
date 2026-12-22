import React from "react";
import { Link } from "react-router-dom";
import "./AboutPage.css";

const stats = [
  { number: "50+", label: "Simulated stocks" },
  { number: "2s", label: "Price refresh rate" },
  { number: "रु 0", label: "Real money needed" },
];

const features = [
  {
    number: "01",
    title: "Learn.",
    description:
      "Build your financial knowledge through interactive quizzes, lessons and rewards.",
    type: "learn",
  },
  {
    number: "02",
    title: "Practice.",
    description:
      "Explore the stock market and place simulated trades without risking real money.",
    type: "practice",
  },
  {
    number: "03",
    title: "Grow.",
    description:
      "Track your portfolio, unlock new levels and grow your financial confidence.",
    type: "grow",
  },
];

function Illustration({ type }) {
  return (
    <svg viewBox="0 0 300 220" className="sg-illustration" aria-hidden="true">
      {type === "learn" && (
        <>
          <ellipse
            cx="150"
            cy="193"
            rx="100"
            ry="12"
            fill="#000"
            opacity=".08"
          />
          <path
            d="M150 65 Q95 30 35 65 V175 Q95 140 150 175Z"
            fill="#fff8ec"
            stroke="#a66d68"
            strokeWidth="2"
          />
          <path
            d="M150 65 Q205 30 265 65 V175 Q205 140 150 175Z"
            fill="#f9e8d8"
            stroke="#a66d68"
            strokeWidth="2"
          />
          {[85, 105, 125].map((y) => (
            <g key={y} stroke="#ba9185" strokeWidth="2">
              <path d={`M55 ${y} Q100 ${y - 15} 130 ${y}`} fill="none" />
              <path d={`M170 ${y} Q210 ${y - 15} 245 ${y}`} fill="none" />
            </g>
          ))}
          <circle cx="230" cy="48" r="28" fill="#c9a46c" />
          <circle cx="230" cy="48" r="21" fill="#e8cb92" />
          <text x="230" y="57" textAnchor="middle" fontSize="25" fill="#795334">
            रु
          </text>
        </>
      )}

      {type === "practice" && (
        <>
          <ellipse
            cx="150"
            cy="200"
            rx="110"
            ry="12"
            fill="#000"
            opacity=".08"
          />
          <rect x="45" y="130" width="45" height="65" rx="7" fill="#c69c83" />
          <rect x="110" y="95" width="45" height="100" rx="7" fill="#b98573" />
          <rect x="175" y="45" width="45" height="150" rx="7" fill="#95665d" />
          <path
            d="M35 100 L100 65 L150 75 L240 15"
            stroke="#69453c"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d="M215 15 H240 V40"
            fill="none"
            stroke="#69453c"
            strokeWidth="5"
          />
        </>
      )}

      {type === "grow" && (
        <>
          <ellipse
            cx="150"
            cy="202"
            rx="90"
            ry="12"
            fill="#000"
            opacity=".08"
          />
          <path
            d="M150 140 Q130 75 150 20"
            stroke="#65785b"
            strokeWidth="5"
            fill="none"
          />
          <path d="M145 90 Q65 95 65 35 Q135 35 145 90" fill="#8b9a7b" />
          <path d="M150 65 Q155 5 225 15 Q220 65 150 65" fill="#a4b095" />
          <path d="M150 120 Q220 60 245 100 Q210 140 150 120" fill="#65785b" />
          <path d="M85 130 H215 L195 195 H105Z" fill="#936d80" />
          <ellipse cx="150" cy="130" rx="65" ry="13" fill="#b798a7" />
        </>
      )}
    </svg>
  );
}

function AboutHero() {
  return (
    <section className="sg-hero">
      <div className="sg-hero-orbit sg-orbit-one" />
      <div className="sg-hero-orbit sg-orbit-two" />

      <div className="sg-container sg-hero-grid">
        <div className="sg-hero-content">
          <span className="sg-eyebrow">ROOTED IN NEPAL · BUILT FOR YOU</span>

          <h1>
            Small steps.
            <br />
            Bigger <em>dreams.</em>
          </h1>

          <p className="sg-nepali">संगिनी — तपाईंको लगानी साथी</p>

          <p className="sg-hero-description">
            A little curiosity today. A lifetime of financial confidence
            tomorrow.
          </p>

          <Link to="/signup" className="sg-button">
            Begin your journey <span>↗</span>
          </Link>
        </div>

        <div className="sg-hero-art" aria-hidden="true">
          <div className="sg-art-halo" />
          <div className="sg-coin sg-coin-back">रु</div>
          <div className="sg-coin sg-coin-front">रु</div>
          <span className="sg-sparkle sg-sparkle-one">✦</span>
          <span className="sg-sparkle sg-sparkle-two">✧</span>
          <span className="sg-art-caption">THE ART OF GROWING.</span>
        </div>
      </div>

      <span className="sg-hero-index">01 — THE BEGINNING</span>
    </section>
  );
}

function AboutStory() {
  return (
    <>
      <section className="sg-container sg-story">
        <div>
          <span className="sg-eyebrow">OUR PHILOSOPHY</span>
          <h2>
            Money shouldn't
            <br />
            feel <em>complicated.</em>
          </h2>
        </div>

        <div className="sg-story-copy">
          <p>
            <strong>Sangini</strong> — meaning companion in Nepali — is a stock
            market simulator designed for anyone curious about investing.
          </p>

          <p>
            We believe everyone deserves a safe space to learn, experiment and
            make mistakes before investing real money. Explore simulated stock
            prices, place buy orders and build your own virtual portfolio.
          </p>

          <p>No pressure. No real financial risk. Just you and your journey.</p>
        </div>
      </section>

      <section className="sg-container sg-stats">
        {stats.map((stat) => (
          <div className="sg-stat" key={stat.label}>
            <strong>{stat.number}</strong>
            <span>{stat.label}</span>
          </div>
        ))}
      </section>

      <section className="sg-container sg-features">
        <div className="sg-section-heading">
          <span className="sg-eyebrow">MADE FOR YOUR JOURNEY</span>
          <h2>
            A little better <em>every day.</em>
          </h2>
          <p>Everything you need to begin exploring the world of investing.</p>
        </div>

        <div className="sg-feature-grid">
          {features.map((feature) => (
            <article
              className={`sg-feature-card sg-${feature.type}`}
              key={feature.type}
            >
              <div className="sg-card-top">
                <span>THE JOURNEY / {feature.number}</span>
                <span>✳</span>
              </div>

              <h3>{feature.title}</h3>

              <Illustration type={feature.type} />

              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="sg-knowledge">
        <div className="sg-container sg-knowledge-grid">
          <div className="sg-knowledge-art">
            <Illustration type="learn" />
          </div>

          <div>
            <span className="sg-eyebrow">THE KNOWLEDGE PORTAL</span>

            <h2>
              Curiosity is your
              <br />
              greatest <em>investment.</em>
            </h2>

            <p>
              Test your understanding of the stock market through interactive
              quizzes, earn points and unlock new levels.
            </p>

            <p>
              Your progress and completed lessons are saved to your account, so
              you can always pick up where you left off.
            </p>

            <Link to="/signup" className="sg-button">
              Start learning <span>↗</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function AboutTeam() {
  return (
    <section className="sg-container sg-founder">
      <div className="sg-founder-portrait">
        <div className="sg-founder-monogram">ST.</div>
        <span>THE HUMAN BEHIND THE IDEA</span>
      </div>

      <div className="sg-founder-content">
        <span className="sg-eyebrow">A NOTE FROM OUR FOUNDER</span>

        <h2>
          Built with <em>purpose.</em>
        </h2>

        <p className="sg-founder-quote">
          “Understanding money should be accessible to everyone.”
        </p>

        <p>
          Susani Tamang is a second-year Computer Science student who built
          Sangini from scratch to make financial education approachable,
          interactive and accessible.
        </p>

        <p>
          From the simulated stock market and portfolio tracker to the gamified
          Knowledge Portal, Sangini was designed and developed using React,
          Node.js, Express and MongoDB.
        </p>

        <div className="sg-founder-signature">Susani Tamang</div>

        <span className="sg-eyebrow">FOUNDER & DEVELOPER</span>

        <div className="sg-tech-stack">
          {["React", "Node.js", "Express", "MongoDB"].map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutPage() {
  return (
    <main className="sg-about">
      <AboutHero />
      <AboutStory />
      <AboutTeam />

      <section className="sg-final">
        <span className="sg-eyebrow">YOUR NEXT CHAPTER</span>
        <h2>
          The future is <em>yours.</em>
        </h2>
        <p>Take your first step toward financial confidence.</p>
        <Link to="/signup" className="sg-button">
          Join Sangini <span>↗</span>
        </Link>
        <p className="sg-nepali">नेपालको लागि बनाइएको</p>
      </section>
    </main>
  );
}

export default AboutPage;
