import React, { useState } from "react";
import { Link } from "react-router-dom";

const features = [
  {
    title: "Learn.",
    subtitle: "Knowledge is your starting point.",
    number: "01",
    theme: "blush",
    description:
      "Understand the stock market through interactive quizzes, lessons and rewarding challenges.",
    benefits: [
      "Stock market quizzes",
      "Points and level unlocking",
      "Saved learning progress",
    ],
    path: "/learn",
    action: "Start learning",
  },
  {
    title: "Practice.",
    subtitle: "Experience without the pressure.",
    number: "02",
    theme: "champagne",
    description:
      "Explore a simulated stock market, experiment with virtual money and discover how trading works.",
    benefits: [
      "Real-time simulated prices",
      "Virtual buy and sell orders",
      "No real money required",
    ],
    path: "/apps",
    action: "Explore the simulator",
  },
  {
    title: "Grow.",
    subtitle: "Every small step matters.",
    number: "03",
    theme: "mauve",
    description:
      "Build financial confidence as you track your portfolio and develop your understanding of investing.",
    benefits: [
      "Personal portfolio tracking",
      "Saved account progress",
      "Learn at your own pace",
    ],
    path: "/signup",
    action: "Begin your journey",
  },
];

function FeatureArt({ index }) {
  return (
    <svg viewBox="0 0 240 200" className="sh-feature-art" aria-hidden="true">
      {index === 0 && (
        <>
          <circle cx="120" cy="100" r="85" fill="#ffffff25" />

          <g transform="rotate(-12 120 100)">
            <rect
              x="48"
              y="40"
              width="145"
              height="130"
              rx="12"
              fill="#89635b"
            />
            <rect
              x="55"
              y="32"
              width="138"
              height="128"
              rx="12"
              fill="#f7f2e7"
            />

            <path d="M124 35 V155" stroke="#ae8b83" strokeWidth="2" />

            {[65, 85, 105, 125].map((y) => (
              <g key={y}>
                <path
                  d={`M70 ${y} H110`}
                  stroke="#ae8b83"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d={`M138 ${y} H178`}
                  stroke="#ae8b83"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </g>
            ))}
          </g>

          <text x="185" y="35" fontSize="30" fill="#89635b">
            ✦
          </text>
        </>
      )}

      {index === 1 && (
        <>
          <circle cx="120" cy="100" r="85" fill="#ffffff35" />

          <rect x="30" y="30" width="180" height="140" rx="18" fill="#f7f2e7" />

          {[65, 95, 125].map((y) => (
            <path key={y} d={`M45 ${y} H195`} stroke="#ae8b8350" />
          ))}

          <path
            d="M45 140 L75 110 L100 125 L135 75 L160 90 L195 45"
            stroke="#89635b"
            strokeWidth="5"
            fill="none"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          <circle cx="195" cy="45" r="6" fill="#89635b" />

          <circle cx="190" cy="155" r="28" fill="#b99670" />
          <circle cx="190" cy="155" r="21" fill="#ead6c3" />

          <text
            x="190"
            y="164"
            textAnchor="middle"
            fontSize="24"
            fill="#39241f"
          >
            रु
          </text>
        </>
      )}

      {index === 2 && (
        <>
          <circle cx="120" cy="100" r="85" fill="#ffffff25" />

          <path
            d="M120 150 Q110 90 130 35"
            stroke="#65735c"
            strokeWidth="6"
            fill="none"
          />

          <path d="M120 95 Q45 95 55 40 Q120 35 120 95" fill="#84917b" />

          <path d="M124 70 Q185 80 195 20 Q135 10 124 70" fill="#65735c" />

          <path d="M120 125 Q180 135 190 85 Q130 75 120 125" fill="#84917b" />

          <path d="M75 135 H165 L150 190 H90 Z" fill="#89635b" />

          <rect x="70" y="130" width="100" height="15" rx="6" fill="#ae8b83" />

          <text x="40" y="30" fontSize="24" fill="#f7f2e7">
            ✦
          </text>
        </>
      )}
    </svg>
  );
}

function Awards() {
  const [active, setActive] = useState(0);
  const selected = features[active];

  return (
    <section className="sh-section sh-features">
      <div className="sh-container">
        <div className="sh-section-label">
          <span>01 / THE SANGINI EXPERIENCE</span>
          <span lang="ne">नेपालको लागि बनाइएको</span>
        </div>

        <div className="sh-intro">
          <h2 className="sh-heading">
            Your future.
            <br />
            <em>Your way.</em>
          </h2>

          <p className="sh-copy">
            A stock market simulator built for Nepal. Discover investing, build
            your knowledge and develop confidence without risking real money.
          </p>
        </div>

        <div className="sh-feature-grid">
          {features.map((feature, index) => (
            <button
              type="button"
              key={feature.title}
              className={`sh-feature-card sh-${feature.theme}
                ${active === index ? "sh-card-active" : ""}`}
              onClick={() => setActive(index)}
              aria-pressed={active === index}
              aria-controls="sh-feature-detail"
            >
              <div className="sh-card-top">
                <span>{feature.number} /</span>
                <span className="sh-circle-arrow">
                  {active === index ? "✓" : "↗"}
                </span>
              </div>

              <FeatureArt index={index} />

              <h3>{feature.title}</h3>
              <p>{feature.subtitle}</p>
            </button>
          ))}
        </div>

        <div className="sh-feature-detail" id="sh-feature-detail" key={active}>
          <div>
            <span className="sh-eyebrow">EXPLORE THE POSSIBILITIES</span>

            <h3>{selected.title}</h3>
            <p className="sh-copy">{selected.description}</p>
          </div>

          <div>
            <ul className="sh-checklist">
              {selected.benefits.map((benefit) => (
                <li key={benefit}>
                  <span>✓</span>
                  {benefit}
                </li>
              ))}
            </ul>

            <Link to={selected.path} className="sh-text-link">
              {selected.action} <span>↗</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Awards;
