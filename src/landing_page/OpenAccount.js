import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./OpenAccount.css";

function OpenAccount() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  const loggedIn = Boolean(localStorage.getItem("token"));

  useEffect(() => {
    const section = sectionRef.current;

    if (!section || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`soa-section ${visible ? "soa-visible" : ""}`}
    >
      {/* Decorative background */}

      <div className="soa-decoration" aria-hidden="true">
        <div className="soa-ring soa-ring-one" />
        <div className="soa-ring soa-ring-two" />
        <div className="soa-ring soa-ring-three" />

        <span className="soa-star soa-star-one">✦</span>
        <span className="soa-star soa-star-two">✧</span>
        <span className="soa-star soa-star-three">✳</span>
      </div>

      <div className="soa-container">
        <div className="soa-top">
          <span>01 — YOUR NEXT CHAPTER</span>
          <span>BUILT FOR YOUR FUTURE</span>
        </div>

        <div className="soa-content">
          <p className="soa-nepali">आफ्नो लगानीको यात्रा आजै सुरु गर्नुहोस्</p>

          <h2 className="soa-heading">
            A little courage.
            <br />
            <em>A bigger future.</em>
          </h2>

          <p className="soa-description">
            Your financial journey doesn't have to start with money. It starts
            with curiosity. Discover, practice and grow with Sangini.
          </p>

          <Link
            to={loggedIn ? "/apps" : "/signup"}
            className="soa-button"
            onClick={() => window.scrollTo(0, 0)}
          >
            <span>
              {loggedIn ? "Continue your journey" : "Begin your journey"}
            </span>

            <span className="soa-button-arrow">↗</span>
          </Link>

          <p className="soa-note">
            No paperwork. No real money. Just possibilities.
          </p>
        </div>

        {/* Benefits */}

        <div className="soa-benefits">
          <div className="soa-benefit">
            <span className="soa-check">✓</span>
            <div>
              <h3>Free to learn</h3>
              <p>Knowledge without barriers.</p>
            </div>
          </div>

          <div className="soa-benefit">
            <span className="soa-check">✓</span>
            <div>
              <h3>No real money</h3>
              <p>Practice without financial risk.</p>
            </div>
          </div>

          <div className="soa-benefit">
            <span className="soa-check">✓</span>
            <div>
              <h3>Your own pace</h3>
              <p>Every small step counts.</p>
            </div>
          </div>
        </div>

        <div className="soa-bottom">
          <span>SMALL STEPS. BIGGER DREAMS.</span>
          <span lang="ne">सिकौं। बढौं। सँगै।</span>
        </div>
      </div>
    </section>
  );
}

export default OpenAccount;
