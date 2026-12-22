import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Footer.css";

const footerGroups = [
  {
    title: "Explore",
    links: [
      { label: "About Sangini", path: "/about" },
      { label: "Our products", path: "/product" },
      { label: "Pricing", path: "/pricing" },
    ],
  },
  {
    title: "Discover",
    links: [
      { label: "Stock simulator", path: "/apps" },
      { label: "Knowledge Portal", path: "/learn" },
      { label: "My portfolio", path: "/apps" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help center", path: "/support" },
      {
        label: "Report an issue",
        path: "/support#issue-report",
      },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Create account", path: "/signup" },
      { label: "Log in", path: "/login" },
      { label: "Dashboard", path: "/apps" },
    ],
  },
];

function Footer() {
  const [progress, setProgress] = useState(0);
  const [openGroups, setOpenGroups] = useState([]);
  const [legalOpen, setLegalOpen] = useState(false);
  const [visible, setVisible] = useState(false);

  const location = useLocation();

  const loggedIn = Boolean(localStorage.getItem("token"));

  /* Scroll progress */

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;

      const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const percentage =
        scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

      setProgress(Math.min(100, Math.max(0, percentage)));
    };

    updateProgress();

    window.addEventListener("scroll", updateProgress, {
      passive: true,
    });

    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  /* Navigation and anchor scrolling */

  useEffect(() => {
    if (location.hash) {
      const frame = requestAnimationFrame(() => {
        const element = document.getElementById(location.hash.slice(1));

        if (element) {
          element.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
              .matches
              ? "auto"
              : "smooth",
          });
        }
      });

      return () => cancelAnimationFrame(frame);
    }
  }, [location.pathname, location.hash]);

  /* Footer entrance animation */

  useEffect(() => {
    const footer = document.querySelector(".sf-footer");

    if (!footer || !("IntersectionObserver" in window)) {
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
      { threshold: 0.05 },
    );

    observer.observe(footer);

    return () => observer.disconnect();
  }, []);

  const toggleGroup = (index) => {
    setOpenGroups((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index],
    );
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <footer className={`sf-footer ${visible ? "sf-visible" : ""}`}>
      {/* Animated brand strip */}

      <div className="sf-marquee" aria-hidden="true">
        <div className="sf-marquee-track">
          {[0, 1].map((item) => (
            <span key={item}>
              Learn with curiosity. ✳ Grow with confidence. ✳ Small steps.
              Bigger dreams. ✳
            </span>
          ))}
        </div>
      </div>

      <div className="sf-container">
        {/* Main call to action */}

        <section className="sf-hero">
          <div className="sf-hero-content">
            <span className="sf-eyebrow">NEPAL INSPIRED. FUTURE FOCUSED.</span>

            <h2>
              The future
              <br />
              <em>is yours.</em>
            </h2>

            <p>
              A little curiosity today.
              <br />A world of possibilities tomorrow.
            </p>

            <Link
              to={loggedIn ? "/apps" : "/signup"}
              className="sf-cta"
              onClick={scrollToTop}
            >
              <span>
                {loggedIn ? "Continue your journey" : "Begin your journey"}
              </span>

              <span className="sf-cta-arrow">↗</span>
            </Link>
          </div>

          {/* Decorative animated artwork */}

          <div className="sf-art" aria-hidden="true">
            <div className="sf-orbit sf-orbit-one" />
            <div className="sf-orbit sf-orbit-two" />
            <div className="sf-orbit sf-orbit-three" />

            <span className="sf-flower">✳</span>
            <span className="sf-art-star">✦</span>

            <span className="sf-art-caption">GOOD THINGS TAKE GROWTH.</span>
          </div>
        </section>

        {/* Navigation */}

        <nav className="sf-navigation" aria-label="Footer navigation">
          {footerGroups.map((group, index) => {
            const isOpen = openGroups.includes(index);

            return (
              <div
                key={group.title}
                className={`sf-nav-group ${isOpen ? "sf-group-open" : ""}`}
              >
                <h3 className="sf-desktop-heading">
                  <span>0{index + 1} /</span>
                  {group.title}
                </h3>

                <button
                  type="button"
                  className="sf-mobile-heading"
                  aria-expanded={isOpen}
                  aria-controls={`sf-links-${index}`}
                  onClick={() => toggleGroup(index)}
                >
                  <span>
                    <small>0{index + 1} / </small>
                    {group.title}
                  </span>

                  <span>{isOpen ? "−" : "+"}</span>
                </button>

                <div id={`sf-links-${index}`} className="sf-nav-links">
                  {group.links.map((item) => (
                    <Link
                      key={item.label}
                      to={item.path}
                      onClick={() => {
                        if (!item.path.includes("#")) {
                          scrollToTop();
                        } else if (
                          location.pathname + location.hash ===
                          item.path
                        ) {
                          document
                            .getElementById(item.path.split("#")[1])
                            ?.scrollIntoView({
                              behavior: "auto",
                            });
                        }
                      }}
                    >
                      <span>{item.label}</span>
                      <span className="sf-link-arrow">↗</span>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </nav>

        {/* Brand identity */}

        <section className="sf-brand">
          <div className="sf-brand-top">
            <span>INDEPENDENTLY BUILT.</span>
            <span>INSPIRED BY NEPAL.</span>
          </div>

          <Link
            to="/"
            className="sf-wordmark"
            aria-label="Sangini homepage"
            onClick={scrollToTop}
          >
            Sangini<span>.</span>
          </Link>

          <div className="sf-brand-bottom">
            <div>
              <p className="sf-nepali">तपाईंको लगानी साथी।</p>

              <p className="sf-brand-description">Your financial companion.</p>
            </div>

            {/* Back to top with scroll progress */}

            <div className="sf-back-top">
              <button
                type="button"
                className="sf-scroll-button"
                onClick={scrollToTop}
                aria-label="Scroll back to top"
              >
                <svg viewBox="0 0 64 64" aria-hidden="true">
                  <circle
                    cx="32"
                    cy="32"
                    r="29"
                    fill="none"
                    stroke="#79594c"
                    strokeWidth="1.5"
                  />

                  <circle
                    cx="32"
                    cy="32"
                    r="29"
                    fill="none"
                    stroke="#ead6c3"
                    strokeWidth="2"
                    strokeDasharray={2 * Math.PI * 29}
                    strokeDashoffset={2 * Math.PI * 29 * (1 - progress / 100)}
                    strokeLinecap="round"
                    transform="rotate(-90 32 32)"
                  />
                </svg>

                <span>↑</span>
              </button>

              <span>BACK TO TOP</span>
            </div>
          </div>
        </section>

        {/* Educational disclaimer */}

        <section className="sf-legal">
          <button
            type="button"
            className="sf-legal-toggle"
            aria-expanded={legalOpen}
            aria-controls="sf-legal-details"
            onClick={() => setLegalOpen(!legalOpen)}
          >
            <span>Educational purpose & important information</span>

            <span>{legalOpen ? "−" : "+"}</span>
          </button>

          <p className="sf-disclaimer">
            Sangini is an educational stock market simulator. No real money or
            securities are traded.
          </p>

          <div
            id="sf-legal-details"
            className={`sf-legal-details ${legalOpen ? "sf-legal-open" : ""}`}
            aria-hidden={!legalOpen}
          >
            <div>
              <p>
                All prices displayed on Sangini are simulated and do not reflect
                actual market values.
              </p>

              <p>
                Sangini is a student project and is not affiliated with any
                licensed brokerage, financial institution or regulatory body.
                Nothing on this platform constitutes financial advice.
              </p>

              <p>
                Investing in real securities involves market risks. Always
                review relevant information before investing through a licensed
                broker.
              </p>
            </div>
          </div>
        </section>

        {/* Bottom bar */}

        <div className="sf-bottom">
          <span>© {new Date().getFullYear()} Sangini.</span>

          <span>
            Designed & developed by <strong>Susani Tamang.</strong>
          </span>

          <span className="sf-bottom-nepali">
            नेपालको लागि बनाइएको <span>✳</span>
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
