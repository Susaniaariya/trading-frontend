import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./PricingPage.css";

const features = [
  {
    number: "01",
    icon: "↗",
    title: "Stock Simulator",
    heading: "Freedom to experiment.",
    description:
      "Explore simulated stock prices, place virtual orders and develop your trading skills without risking real money.",
    benefits: [
      "Simulated stock prices",
      "Virtual buy orders",
      "Price updates every 2 seconds",
    ],
    color: "#ead6c3",
    link: "/apps",
  },
  {
    number: "02",
    icon: "◔",
    title: "Portfolio",
    heading: "See how far you've come.",
    description:
      "Monitor your holdings, average purchase price and portfolio value as simulated market prices change.",
    benefits: [
      "Personal portfolio dashboard",
      "Saved holdings",
      "Order history",
    ],
    color: "#e9c8c3",
    link: "/apps",
  },
  {
    number: "03",
    icon: "✳",
    title: "Knowledge Portal",
    heading: "Make curiosity your advantage.",
    description:
      "Discover financial concepts through interactive quizzes, earn points and unlock new learning levels.",
    benefits: [
      "Interactive quizzes",
      "Points and rewards",
      "Progressive learning levels",
    ],
    color: "#d2c3d0",
    link: "/learn",
  },
  {
    number: "04",
    icon: "◎",
    title: "Your Account",
    heading: "Your progress belongs to you.",
    description:
      "Your portfolio, completed lessons and points are saved so you can continue your journey whenever you return.",
    benefits: [
      "Personal account",
      "Saved learning progress",
      "Persistent portfolio",
    ],
    color: "#d7dfcb",
    link: "/signup",
  },
];

const journeys = {
  beginner: {
    title: "Every expert starts somewhere.",
    description: "Take small steps and build a strong financial foundation.",
    steps: [
      "Discover basic financial concepts.",
      "Complete your first knowledge quiz.",
      "Make your first virtual trade.",
    ],
    link: "/learn",
    button: "Start learning",
  },

  intermediate: {
    title: "Turn knowledge into experience.",
    description: "Put what you already know into practice.",
    steps: [
      "Explore the simulated stock market.",
      "Build your virtual portfolio.",
      "Track your portfolio performance.",
    ],
    link: "/apps",
    button: "Explore the simulator",
  },

  advanced: {
    title: "Keep challenging yourself.",
    description: "Experiment with new ideas in a risk-free environment.",
    steps: [
      "Explore portfolio diversification.",
      "Experiment with different allocations.",
      "Challenge yourself with advanced quizzes.",
    ],
    link: "/apps",
    button: "Start exploring",
  },
};

const faqs = [
  {
    question: "Is Sangini really free?",
    answer:
      "Yes. Sangini's stock simulator, portfolio dashboard and Knowledge Portal are free to use. There are no subscription or simulated trading fees.",
  },
  {
    question: "Do I need to deposit real money?",
    answer:
      "No. Sangini is an educational simulator. You practice using virtual funds instead of real money.",
  },
  {
    question: "Can I withdraw my virtual profits?",
    answer:
      "No. Virtual funds and simulated profits have no real monetary value and cannot be withdrawn.",
  },
  {
    question: "Are the stock prices real?",
    answer:
      "The prices are simulated and update every two seconds to imitate market movements. They are not live exchange prices.",
  },
  {
    question: "Will my progress be saved?",
    answer:
      "Yes. Your portfolio, points and completed lessons are saved to your account so you can continue when you return.",
  },
  {
    question: "Do I need investing experience?",
    answer:
      "Not at all. Sangini is designed for beginners as well as people who want to practice and improve their financial knowledge.",
  },
];

const format = (value) => value.toLocaleString("en-NP");

/* HERO */

function PricingHero() {
  return (
    <section className="pr-hero">
      <div className="pr-container pr-hero-grid">
        <div className="pr-hero-content">
          <span className="pr-eyebrow">FINANCIAL EDUCATION FOR EVERYONE</span>

          <h1>
            Invest in
            <br />
            yourself.
            <br />
            <em>Not in fees.</em>
          </h1>

          <p>
            Because the opportunity to learn, explore and grow shouldn't come
            with a price tag.
          </p>

          <a href="#membership" className="pr-button">
            Discover your membership <span>↗</span>
          </a>

          <span className="pr-nepali">सबैका लागि निःशुल्क।</span>
        </div>

        <div className="pr-hero-art" aria-hidden="true">
          <div className="pr-orbit pr-orbit-one" />
          <div className="pr-orbit pr-orbit-two" />

          <div className="pr-coin pr-coin-back">रु</div>
          <div className="pr-coin pr-coin-front">रु</div>

          <span className="pr-sparkle pr-sparkle-one">✦</span>
          <span className="pr-sparkle pr-sparkle-two">✧</span>

          <div className="pr-price-tag">
            <span>THE PRICE OF POSSIBILITY</span>
            <strong>रु 0.</strong>
            <p>Free to explore.</p>
          </div>
        </div>
      </div>

      <div className="pr-hero-footer">
        <span>01 — THE FREEDOM TO LEARN</span>
        <span>MADE FOR EVERYONE.</span>
      </div>
    </section>
  );
}

/* MEMBERSHIP */

function Membership() {
  const benefits = [
    "Stock market simulator",
    "Virtual trading funds",
    "Personal portfolio dashboard",
    "Simulated market updates",
    "Interactive financial quizzes",
    "Saved account and learning progress",
  ];

  const moveCard = (event) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <section id="membership" className="pr-container pr-membership pr-reveal">
      <div className="pr-membership-copy">
        <span className="pr-eyebrow">01 / YOUR MEMBERSHIP</span>

        <h2>
          Everything.
          <br />
          For <em>everyone.</em>
        </h2>

        <p>
          No complicated pricing plans. No subscription fees. Just one
          membership with everything you need to begin your financial journey.
        </p>

        <div className="pr-small-note">
          <span>✳</span>
          <p>Your curiosity is the only investment you need to get started.</p>
        </div>
      </div>

      <article className="pr-membership-card" onMouseMove={moveCard}>
        <div className="pr-card-header">
          <span>SANGINI / MEMBERSHIP</span>
          <span>✦</span>
        </div>

        <div className="pr-membership-price">
          <span>ALL ACCESS</span>
          <strong>रु 0.</strong>
          <p>No subscription required.</p>
        </div>

        <div className="pr-benefits">
          {benefits.map((benefit) => (
            <div key={benefit}>
              <span>✓</span>
              {benefit}
            </div>
          ))}
        </div>

        <Link to="/signup" className="pr-button">
          Begin your journey <span>↗</span>
        </Link>

        <p className="pr-card-note">No payment information required.</p>
      </article>
    </section>
  );
}

/* INTERACTIVE FEE CALCULATOR */

function SavingsCalculator() {
  const [trades, setTrades] = useState(20);
  const [fee, setFee] = useState(25);
  const [period, setPeriod] = useState("monthly");

  const monthly = trades * fee;
  const total = period === "monthly" ? monthly : monthly * 12;

  return (
    <section className="pr-calculator-section">
      <div className="pr-container pr-calculator-grid pr-reveal">
        <div>
          <span className="pr-eyebrow">02 / THE VALUE OF PRACTICE</span>

          <h2>
            More practice.
            <br />
            Less <em>expense.</em>
          </h2>

          <p>
            Explore how hypothetical transaction fees can add up over time. Move
            the slider and discover the value of practicing with virtual money.
          </p>

          <p className="pr-disclaimer">
            This is an illustrative fee calculator, not a comparison with actual
            brokerage rates. Simulated trading is not equivalent to real
            investing.
          </p>
        </div>

        <div className="pr-calculator">
          <div className="pr-card-header">
            <span>THE FEE CALCULATOR</span>
            <span>↗</span>
          </div>

          <div className="pr-slider-heading">
            <label htmlFor="trade-slider">Trades per month</label>

            <strong>{trades}</strong>
          </div>

          <input
            id="trade-slider"
            className="pr-slider"
            type="range"
            min="5"
            max="100"
            step="5"
            value={trades}
            onChange={(e) => setTrades(Number(e.target.value))}
            style={{
              "--progress": `${((trades - 5) / 95) * 100}%`,
            }}
          />

          <div className="pr-range-labels">
            <span>5 trades</span>
            <span>100 trades</span>
          </div>

          <label className="pr-field-label">Hypothetical fee per trade</label>

          <div className="pr-segments">
            {[10, 25, 50].map((value) => (
              <button
                key={value}
                aria-pressed={fee === value}
                className={fee === value ? "active" : ""}
                onClick={() => setFee(value)}
              >
                रु {value}
              </button>
            ))}
          </div>

          <div className="pr-period">
            {["monthly", "yearly"].map((value) => (
              <button
                key={value}
                aria-pressed={period === value}
                className={period === value ? "active" : ""}
                onClick={() => setPeriod(value)}
              >
                {value === "monthly" ? "Monthly" : "Yearly"}
              </button>
            ))}
          </div>

          <div className="pr-calculator-results">
            <div>
              <span>Hypothetical fees</span>
              <strong key={total} className="pr-number">
                रु {format(total)}
              </strong>
            </div>

            <div>
              <span>Sangini practice fees</span>
              <strong>रु 0</strong>
            </div>
          </div>

          <div className="pr-comparison">
            <span>Hypothetical transaction fees</span>

            <div className="pr-bar">
              <div
                style={{
                  width: `${
                    (total / (period === "monthly" ? 5000 : 60000)) * 100
                  }%`,
                }}
              />
            </div>

            <span>Sangini simulated trading fees</span>

            <div className="pr-bar pr-empty-bar" />
          </div>

          <div className="pr-calculator-note">
            <span>✳</span>
            <p>Your learning journey doesn't require transaction fees.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* INTERACTIVE MEMBERSHIP FEATURES */

function FeatureExplorer() {
  const [active, setActive] = useState(0);
  const feature = features[active];

  return (
    <section className="pr-container pr-features pr-reveal">
      <div className="pr-centered">
        <span className="pr-eyebrow">03 / EXPLORE WHAT'S INCLUDED</span>

        <h2>
          One membership.
          <br />
          Endless <em>discovery.</em>
        </h2>

        <p>Select a feature to explore your benefits.</p>
      </div>

      <div className="pr-feature-tabs">
        {features.map((item, index) => (
          <button
            key={item.title}
            aria-pressed={active === index}
            className={active === index ? "active" : ""}
            onClick={() => setActive(index)}
          >
            <span>{item.number}</span>
            <strong>{item.icon}</strong>
            {item.title}
          </button>
        ))}
      </div>

      <div
        className="pr-feature-panel"
        style={{ backgroundColor: feature.color }}
      >
        <div className="pr-feature-art" key={feature.title}>
          <span className="pr-feature-orbit" />
          <span className="pr-feature-symbol">{feature.icon}</span>
          <span className="pr-feature-art-label">
            THE SANGINI EXPERIENCE / {feature.number}
          </span>
        </div>

        <div className="pr-feature-content" key={active}>
          <span className="pr-eyebrow">INCLUDED / {feature.number}</span>

          <h3>{feature.heading}</h3>

          <p>{feature.description}</p>

          <div className="pr-feature-benefits">
            {feature.benefits.map((benefit) => (
              <div key={benefit}>
                <span>✓</span> {benefit}
              </div>
            ))}
          </div>

          <div className="pr-feature-bottom">
            <strong>रु 0</strong>

            <Link to={feature.link} className="pr-button">
              Explore <span>↗</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* PERSONALIZED LEARNING JOURNEY */

function JourneyPlanner() {
  const [level, setLevel] = useState("beginner");
  const [completed, setCompleted] = useState([]);

  const journey = journeys[level];

  const chooseLevel = (value) => {
    setLevel(value);
    setCompleted([]);
  };

  const toggleStep = (index) => {
    setCompleted((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index],
    );
  };

  return (
    <section className="pr-journey-section">
      <div className="pr-container pr-journey-grid pr-reveal">
        <div>
          <span className="pr-eyebrow">04 / MAKE IT YOURS</span>

          <h2>
            Your journey.
            <br />
            Your <em>pace.</em>
          </h2>

          <p>
            Tell us where you're starting, and discover a learning path designed
            for your experience.
          </p>

          <div className="pr-level-options">
            {[
              ["beginner", "I'm completely new."],
              ["intermediate", "I know a little."],
              ["advanced", "I'm ready for a challenge."],
            ].map(([value, label]) => (
              <button
                key={value}
                aria-pressed={level === value}
                className={level === value ? "active" : ""}
                onClick={() => chooseLevel(value)}
              >
                <span className="pr-radio" />
                {label}
                <span>↗</span>
              </button>
            ))}
          </div>
        </div>

        <div className="pr-journey-card" key={level}>
          <div className="pr-card-header">
            <span>YOUR PERSONAL ROADMAP</span>
            <span>✳</span>
          </div>

          <h3>{journey.title}</h3>
          <p>{journey.description}</p>

          <div className="pr-roadmap-progress">
            <span>{completed.length} of 3 steps checked</span>

            <div className="pr-bar">
              <div
                style={{
                  width: `${(completed.length / 3) * 100}%`,
                }}
              />
            </div>
          </div>

          <div className="pr-roadmap">
            {journey.steps.map((step, index) => (
              <button
                key={step}
                aria-pressed={completed.includes(index)}
                className={completed.includes(index) ? "completed" : ""}
                onClick={() => toggleStep(index)}
              >
                <span>{completed.includes(index) ? "✓" : `0${index + 1}`}</span>

                <span>{step}</span>
              </button>
            ))}
          </div>

          {completed.length === 3 && (
            <p className="pr-completion" role="status">
              ✳ All steps checked. Keep growing!
            </p>
          )}

          <div className="pr-journey-cost">
            <span>Your membership cost</span>
            <strong>रु 0.</strong>
          </div>

          <Link to={journey.link} className="pr-button">
            {journey.button} <span>↗</span>
          </Link>

          <p className="pr-card-note">
            This roadmap is a planning preview. Your actual learning progress is
            saved inside your account.
          </p>
        </div>
      </div>
    </section>
  );
}

/* FAQ ACCORDION */

function FAQ() {
  const [open, setOpen] = useState(null);

  return (
    <section className="pr-container pr-faq pr-reveal">
      <div>
        <span className="pr-eyebrow">05 / A LITTLE MORE CLARITY</span>

        <h2>
          Curious
          <br />
          about <em>something?</em>
        </h2>

        <p>Everything you might want to know before beginning your journey.</p>
      </div>

      <div className="pr-faq-list">
        {faqs.map((faq, index) => (
          <div
            key={faq.question}
            className={`pr-faq-item ${open === index ? "active" : ""}`}
          >
            <button
              aria-expanded={open === index}
              aria-controls={`pr-answer-${index}`}
              onClick={() => setOpen(open === index ? null : index)}
            >
              <span className="pr-faq-number">0{index + 1}</span>

              <span>{faq.question}</span>

              <span className="pr-faq-icon">{open === index ? "−" : "+"}</span>
            </button>

            <div
              id={`pr-answer-${index}`}
              className="pr-faq-answer"
              aria-hidden={open !== index}
            >
              <div>
                <p>{faq.answer}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* MAIN PAGE */

function PricingPage() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("pr-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );

    document.querySelectorAll(".pr-page .pr-reveal").forEach((element) => {
      element.classList.add("pr-animate");
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="pr-page">
      <PricingHero />

      <div className="pr-marquee" aria-hidden="true">
        <div className="pr-marquee-track">
          {[0, 1].map((item) => (
            <span key={item}>
              Free to learn. ✳ Free to explore. ✳ Free to grow. ✳
            </span>
          ))}
        </div>
      </div>

      <Membership />
      <SavingsCalculator />
      <FeatureExplorer />
      <JourneyPlanner />
      <FAQ />

      <section className="pr-final">
        <span className="pr-eyebrow">THE BEGINNING OF SOMETHING BIGGER</span>

        <h2>
          Your future.
          <br />
          <em>Priceless.</em>
        </h2>

        <p>Take the first step toward financial confidence.</p>

        <Link to="/signup" className="pr-button">
          Join Sangini for free <span>↗</span>
        </Link>

        <span className="pr-nepali">तपाईंको भविष्य, तपाईंको हातमा।</span>

        <p className="pr-final-disclaimer">
          Sangini is an educational stock market simulator. No real financial
          transactions take place.
        </p>
      </section>
    </main>
  );
}

export default PricingPage;
