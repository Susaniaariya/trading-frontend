import React from "react";
import { useNavigate } from "react-router-dom";
import "./Hero.css";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero-wrap">
      <div className="hero-inner">
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="hero-line" />
            ROOTED IN NEPAL. BUILT FOR YOU.
          </div>

          <h1 className="hero-heading">
            Small steps.
            <br />
            Bigger
            <br />
            <em>dreams.</em>
          </h1>

          <p className="hero-devanagari">संगिनी — तपाईंको लगानी साथी</p>

          <p className="hero-sub">
            Discover the world of investing at your own pace. Learn, trade and
            grow your financial confidence without risking real money.
          </p>

          <div className="hero-btns">
            <button
              className="hero-btn-primary"
              onClick={() => navigate("/signup")}
            >
              Begin your journey
              <span>↗</span>
            </button>

            <button
              className="hero-btn-outline"
              onClick={() => navigate("/login")}
            >
              Log in
            </button>
          </div>

          <div className="hero-note">
            Free to explore. No real money required.
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-img-wrap">
            <img
              src="/media/images/homeHero.png"
              alt="Sangini investment simulator"
              className="hero-img"
              fetchPriority="high"
            />
          </div>

          <div className="hero-image-caption">
            <span>01 — YOUR FINANCIAL JOURNEY</span>
            <span>NEPAL · 2026</span>
          </div>
        </div>
      </div>

      <div className="hero-bottom">
        <span>LEARN.</span>
        <span className="hero-bottom-dot" />
        <span>PRACTICE.</span>
        <span className="hero-bottom-dot" />
        <span>GROW.</span>
      </div>
    </section>
  );
}

export default Hero;
