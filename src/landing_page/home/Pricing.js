import React, { useState } from "react";
import { Link } from "react-router-dom";

const benefits = [
  {
    title: "Stock simulator",
    description: "Practice investing with simulated prices and virtual money.",
    icon: "↗",
  },
  {
    title: "Knowledge Portal",
    description: "Complete lessons, earn points and unlock quiz levels.",
    icon: "✳",
  },
  {
    title: "Portfolio tracking",
    description: "Explore your holdings, average costs and portfolio value.",
    icon: "◎",
  },
  {
    title: "Account progress",
    description: "Return to your saved portfolio and learning progress.",
    icon: "✓",
  },
];

function Pricing() {
  const [active, setActive] = useState(0);

  return (
    <section className="sh-section sh-pricing">
      <div className="sh-container">
        <div className="sh-section-label">
          <span>03 / ACCESS WITHOUT BARRIERS</span>
          <span lang="ne">सबैका लागि निःशुल्क</span>
        </div>

        <div className="sh-split sh-pricing-layout">
          <div>
            <h2 className="sh-heading">
              Knowledge
              <br />
              is priceless.
              <br />
              <em>Access is free.</em>
            </h2>

            <p className="sh-copy">
              No subscriptions. No hidden fees. No real money required.
              Everything you need to start learning, without the financial
              barriers.
            </p>

            <Link to="/signup" className="sh-button">
              Get started for free <span>↗</span>
            </Link>
          </div>

          <div className="sh-price-card">
            <div className="sh-price-top">
              <span>THE SANGINI EXPERIENCE</span>
              <span>✳</span>
            </div>

            <div className="sh-price">
              <span>रु</span> 0
            </div>

            <p className="sh-price-caption">Full access. Zero cost.</p>

            <div className="sh-price-options">
              {benefits.map((benefit, index) => (
                <button
                  type="button"
                  key={benefit.title}
                  aria-expanded={active === index}
                  aria-controls={`sh-price-info-${index}`}
                  onClick={() => setActive(active === index ? -1 : index)}
                  className={active === index ? "sh-price-selected" : ""}
                >
                  <span className="sh-price-icon">{benefit.icon}</span>

                  <span>{benefit.title}</span>

                  <span>{active === index ? "−" : "+"}</span>
                </button>
              ))}

              {benefits.map((benefit, index) => (
                <div
                  key={benefit.title}
                  id={`sh-price-info-${index}`}
                  hidden={active !== index}
                  className="sh-price-description"
                >
                  {benefit.description}
                </div>
              ))}
            </div>

            <p className="sh-price-note">Free to learn. Free to explore.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Pricing;
