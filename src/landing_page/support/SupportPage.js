import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./SupportPage.css";

const topics = [
  {
    title: "Account & Login",
    icon: "fa-user",
    color: "#ead6c3",
    articles: [
      {
        question: "How do I create an account?",
        answer:
          "Select Get started in the navigation bar. Enter your username, email and password to create your free Sangini account.",
        link: "/signup",
        action: "Create an account",
      },
      {
        question: "I forgot my password. What should I do?",
        answer:
          "Check whether your browser has saved your password. If you cannot recover it, contact the platform administrator for assistance. Never share your password.",
      },
      {
        question: "Why was I logged out?",
        answer:
          "Your login session may have expired. Sign in again to restore access to your account.",
        link: "/login",
        action: "Log in",
      },
      {
        question: "How do I update my profile?",
        answer:
          "Open your dashboard to review your account information. If profile editing is unavailable, contact the platform administrator.",
        link: "/apps",
        action: "Open dashboard",
      },
    ],
  },
  {
    title: "Stock Simulator",
    icon: "fa-chart-line",
    color: "#e9c8c3",
    articles: [
      {
        question: "How do I place a buy order?",
        answer:
          "Open the trading simulator, select a stock, enter the quantity you want to purchase and confirm your order. Make sure you have enough virtual funds.",
        link: "/apps",
        action: "Open simulator",
      },
      {
        question: "Why are prices changing automatically?",
        answer:
          "Sangini generates simulated stock price movements every two seconds to imitate the behavior of a stock market.",
      },
      {
        question: "Where can I see my order history?",
        answer:
          "Open your trading dashboard and navigate to the Orders section to review your previous simulated transactions.",
        link: "/apps",
        action: "View dashboard",
      },
      {
        question: "How is my portfolio value calculated?",
        answer:
          "Your portfolio value is calculated by multiplying the quantity of each stock you own by its current simulated price, then adding those values together.",
      },
    ],
  },
  {
    title: "Knowledge Portal",
    icon: "fa-graduation-cap",
    color: "#d2c3d0",
    articles: [
      {
        question: "Why isn't my quiz progress saving?",
        answer:
          "Make sure you are signed into your account and have a stable internet connection. Refresh the Knowledge Portal and check whether your progress appears.",
        link: "/learn",
        action: "Open Knowledge Portal",
      },
      {
        question: "How do I earn points?",
        answer:
          "Complete quizzes and answer questions correctly to earn learning points.",
      },
      {
        question: "How do I unlock the next level?",
        answer:
          "Complete the required quizzes in your current level. Progress through the available lessons to unlock more advanced financial concepts.",
        link: "/learn",
        action: "Continue learning",
      },
      {
        question: "My points disappeared after login.",
        answer:
          "Check that you are using the same account as before. Refresh the page and verify your completed lessons. If the problem continues, prepare an issue report.",
      },
    ],
  },
  {
    title: "Portfolio & Holdings",
    icon: "fa-wallet",
    color: "#d7dfcb",
    articles: [
      {
        question: "How do I view my holdings?",
        answer:
          "Open your dashboard and navigate to Holdings to see the virtual stocks you currently own.",
        link: "/apps",
        action: "View portfolio",
      },
      {
        question: "What does average cost mean?",
        answer:
          "Average cost is the average purchase price per share, calculated by dividing the total purchase cost by the total number of shares purchased.",
      },
      {
        question: "Why is my portfolio value changing?",
        answer:
          "The current value of your holdings changes whenever simulated stock prices increase or decrease.",
      },
      {
        question: "How do I track my performance?",
        answer:
          "Review your holdings, average purchase prices and current simulated market values in your portfolio dashboard.",
        link: "/apps",
        action: "Track portfolio",
      },
    ],
  },
  {
    title: "Watchlist",
    icon: "fa-list",
    color: "#e5c9ac",
    articles: [
      {
        question: "Why are stock prices wiggling?",
        answer:
          "The watchlist uses simulated price movements to create an interactive market experience. These are not live exchange prices.",
      },
      {
        question: "What do the red and green arrows mean?",
        answer:
          "Green indicators represent upward price movements. Red indicators represent downward price movements.",
      },
      {
        question: "How often do prices update?",
        answer:
          "Simulated stock prices update approximately every two seconds.",
      },
      {
        question: "Which stocks are available?",
        answer:
          "Open the watchlist inside your trading dashboard to explore the currently available simulated stocks.",
        link: "/apps",
        action: "Explore stocks",
      },
    ],
  },
  {
    title: "General",
    icon: "fa-circle-info",
    color: "#e4ddd1",
    articles: [
      {
        question: "Is Sangini a real trading platform?",
        answer:
          "No. Sangini is an educational stock market simulator. All trading activity uses virtual money and has no real monetary value.",
      },
      {
        question: "Is my data safe?",
        answer:
          "Use a strong, unique password and never share your login credentials. Avoid including passwords or authentication tokens in support reports.",
      },
      {
        question: "How do I contact support?",
        answer:
          "Use the issue report section below to prepare a description of your problem that you can share with the platform administrator.",
      },
      {
        question: "About Sangini",
        answer:
          "Sangini means companion in Nepali. The platform is designed to make financial education and simulated investing more accessible.",
        link: "/about",
        action: "Discover Sangini",
      },
    ],
  },
];

const allArticles = topics.flatMap((topic) =>
  topic.articles.map((article) => ({
    ...article,
    category: topic.title,
  })),
);

const troubleshooting = [
  {
    title: "I can't log in",
    icon: "fa-lock",
    steps: [
      "Double-check your email address and password.",
      "Make sure your internet connection is working.",
      "Refresh the page and try signing in again.",
      "If the server is temporarily unavailable, wait a moment and retry.",
    ],
    link: "/login",
    action: "Try logging in",
  },
  {
    title: "My trade isn't working",
    icon: "fa-chart-line",
    steps: [
      "Make sure you are signed into your account.",
      "Check your available virtual balance.",
      "Confirm your selected stock and order quantity.",
      "Refresh your dashboard and review your order history before retrying.",
    ],
    link: "/apps",
    action: "Open dashboard",
  },
  {
    title: "My progress is missing",
    icon: "fa-graduation-cap",
    steps: [
      "Check that you are using the correct account.",
      "Make sure your internet connection is stable.",
      "Refresh the Knowledge Portal.",
      "Review your points and completed lessons.",
    ],
    link: "/learn",
    action: "Check my progress",
  },
  {
    title: "Something isn't loading",
    icon: "fa-rotate",
    steps: [
      "Check your internet connection.",
      "Refresh the page.",
      "Try opening Sangini in another browser.",
      "If the problem continues, prepare an issue report.",
    ],
    link: "/apps",
    action: "Return to dashboard",
  },
];

/* ARTICLE ACCORDION */

function Article({ article }) {
  const [open, setOpen] = useState(false);
  const [feedback, setFeedback] = useState(null);

  return (
    <article className={`su-article ${open ? "is-open" : ""}`}>
      <button
        className="su-article-button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span>{article.question}</span>

        <span className="su-article-icon">{open ? "−" : "+"}</span>
      </button>

      <div className="su-article-answer" aria-hidden={!open}>
        <div>
          <div className="su-answer-content">
            <p>{article.answer}</p>

            {article.link && (
              <Link
                to={article.link}
                className="su-text-link"
                tabIndex={open ? 0 : -1}
              >
                {article.action} ↗
              </Link>
            )}

            <div className="su-feedback">
              {feedback === null ? (
                <>
                  <span>Was this helpful?</span>

                  <button
                    tabIndex={open ? 0 : -1}
                    onClick={() => setFeedback(true)}
                  >
                    Yes
                  </button>

                  <button
                    tabIndex={open ? 0 : -1}
                    onClick={() => setFeedback(false)}
                  >
                    Not quite
                  </button>
                </>
              ) : (
                <span role="status">
                  {feedback
                    ? "Glad this helped!"
                    : "Try our guided troubleshooting below."}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

/* SEARCH HERO */

function SupportHero() {
  const [search, setSearch] = useState("");

  const results = allArticles.filter((article) => {
    const text = `
      ${article.question}
      ${article.answer}
      ${article.category}
    `.toLowerCase();

    return search
      .toLowerCase()
      .trim()
      .split(/\s+/)
      .every((word) => text.includes(word));
  });

  const popularQuestions = [
    "How do I place a buy order?",
    "Why isn't my quiz progress saving?",
    "Why are prices changing automatically?",
  ];

  return (
    <section className="su-hero">
      <div className="su-container">
        <div className="su-hero-top">
          <span>THE SANGINI HELP CENTER</span>

          <a href="#issue-report" className="su-text-link">
            Report an issue ↗
          </a>
        </div>

        <div className="su-hero-grid">
          <div className="su-hero-content">
            <span className="su-eyebrow">A LITTLE HELP GOES A LONG WAY</span>

            <h1>
              We're here
              <br />
              <em>for you.</em>
            </h1>

            <p>
              Every question is a step toward confidence. Let's find the answers
              together.
            </p>

            <div className="su-search">
              <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />

              <input
                type="search"
                aria-label="Search support articles"
                placeholder="What can we help you with?"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              {search && (
                <button aria-label="Clear search" onClick={() => setSearch("")}>
                  ×
                </button>
              )}
            </div>

            <div className="su-popular-searches">
              <span>POPULAR SEARCHES</span>

              <div>
                {["Login", "Buy order", "Points", "Portfolio"].map((term) => (
                  <button key={term} onClick={() => setSearch(term)}>
                    {term} ↗
                  </button>
                ))}
              </div>
            </div>

            <span className="su-nepali">हामी तपाईंको साथमा छौं।</span>
          </div>

          <div className="su-hero-art" aria-hidden="true">
            <div className="su-orbit su-orbit-one" />
            <div className="su-orbit su-orbit-two" />

            <div className="su-bubble su-bubble-back">✳</div>

            <div className="su-bubble su-bubble-front">?</div>

            <span className="su-sparkle su-sparkle-one">✦</span>

            <span className="su-sparkle su-sparkle-two">✧</span>

            <div className="su-floating-note">
              <span>YOUR FINANCIAL COMPANION</span>
              <strong>Always learning.</strong>
              <p>Always growing.</p>
            </div>
          </div>
        </div>

        {search.trim() ? (
          <div className="su-search-results">
            <div className="su-results-heading">
              <h3>Search results</h3>

              <span role="status">{results.length} articles found</span>
            </div>

            {results.length ? (
              results.map((article) => (
                <div className="su-search-result" key={article.question}>
                  <span className="su-result-category">{article.category}</span>

                  <Article article={article} />
                </div>
              ))
            ) : (
              <div className="su-no-results">
                <h3>Nothing quite like that.</h3>

                <p>
                  Try another keyword or explore our support categories below.
                </p>

                <button className="su-button" onClick={() => setSearch("")}>
                  Clear search ↗
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="su-popular-questions">
            <span className="su-eyebrow">FREQUENTLY EXPLORED</span>

            {popularQuestions.map((question) => (
              <button key={question} onClick={() => setSearch(question)}>
                {question}
                <span>↗</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/* SUPPORT CATEGORIES */

function TopicExplorer() {
  const [active, setActive] = useState(0);
  const topic = topics[active];

  return (
    <section className="su-container su-topics su-reveal">
      <div className="su-centered">
        <span className="su-eyebrow">01 / EXPLORE BY TOPIC</span>

        <h2>
          A question for
          <br />
          <em>every curiosity.</em>
        </h2>

        <p>Choose a topic to find the guidance you need.</p>
      </div>

      <div className="su-topic-grid">
        {topics.map((item, index) => (
          <button
            key={item.title}
            aria-pressed={active === index}
            className={`su-topic-card ${active === index ? "active" : ""}`}
            style={{ "--topic-color": item.color }}
            onClick={() => setActive(index)}
          >
            <div className="su-topic-top">
              <span>0{index + 1}</span>
              <span>↗</span>
            </div>

            <i className={`fa-solid ${item.icon}`} aria-hidden="true" />

            <h3>{item.title}</h3>

            <span className="su-topic-count">
              {item.articles.length} help articles
            </span>
          </button>
        ))}
      </div>

      <div className="su-topic-panel" style={{ backgroundColor: topic.color }}>
        <div className="su-topic-intro" key={topic.title}>
          <span className="su-eyebrow">SUPPORT / 0{active + 1}</span>

          <h3>{topic.title}</h3>

          <p>Everything you need to know about {topic.title.toLowerCase()}.</p>

          <i className={`fa-solid ${topic.icon}`} aria-hidden="true" />
        </div>

        <div className="su-topic-articles">
          {topic.articles.map((article) => (
            <Article key={article.question} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* GUIDED TROUBLESHOOTING */

function Troubleshooting() {
  const [selected, setSelected] = useState(null);
  const [completed, setCompleted] = useState([]);
  const [resolved, setResolved] = useState(null);

  const issue = selected !== null ? troubleshooting[selected] : null;

  const selectIssue = (index) => {
    setSelected(index);
    setCompleted([]);
    setResolved(null);
  };

  const toggleStep = (index) => {
    setCompleted((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index],
    );
  };

  return (
    <section className="su-troubleshoot-section">
      <div className="su-container su-split su-reveal">
        <div>
          <span className="su-eyebrow">02 / GUIDED SUPPORT</span>

          <h2>
            Small steps.
            <br />
            <em>Simple solutions.</em>
          </h2>

          <p className="su-section-description">
            Something not quite right? Choose the issue you're experiencing and
            we'll guide you through some possible solutions.
          </p>

          <div className="su-issue-options">
            {troubleshooting.map((item, index) => (
              <button
                key={item.title}
                aria-pressed={selected === index}
                className={selected === index ? "active" : ""}
                onClick={() => selectIssue(index)}
              >
                <i className={`fa-solid ${item.icon}`} />

                <span>{item.title}</span>

                <span>↗</span>
              </button>
            ))}
          </div>
        </div>

        <div className="su-guide-card">
          {!issue ? (
            <div className="su-guide-empty">
              <span>✳</span>

              <h3>Let's figure it out.</h3>

              <p>
                Select an issue to begin your personalized troubleshooting
                guide.
              </p>
            </div>
          ) : (
            <div className="su-guide-content" key={selected}>
              <div className="su-card-header">
                <span>YOUR TROUBLESHOOTING GUIDE</span>
                <span>✳</span>
              </div>

              <h3>{issue.title}</h3>

              <div className="su-progress-label">
                <span>Steps completed</span>

                <strong>
                  {completed.length}/{issue.steps.length}
                </strong>
              </div>

              <div className="su-progress">
                <div
                  style={{
                    width: `${(completed.length / issue.steps.length) * 100}%`,
                  }}
                />
              </div>

              <div className="su-guide-steps">
                {issue.steps.map((step, index) => (
                  <button
                    key={step}
                    aria-pressed={completed.includes(index)}
                    className={completed.includes(index) ? "completed" : ""}
                    onClick={() => toggleStep(index)}
                  >
                    <span>
                      {completed.includes(index) ? "✓" : `0${index + 1}`}
                    </span>

                    <span>{step}</span>
                  </button>
                ))}
              </div>

              <Link to={issue.link} className="su-text-link">
                {issue.action} ↗
              </Link>

              <div className="su-resolution">
                <strong>Did this solve your problem?</strong>

                <div>
                  <button
                    aria-pressed={resolved === true}
                    className={resolved === true ? "active" : ""}
                    onClick={() => setResolved(true)}
                  >
                    Yes, thank you
                  </button>

                  <button
                    aria-pressed={resolved === false}
                    className={resolved === false ? "active" : ""}
                    onClick={() => setResolved(false)}
                  >
                    Not yet
                  </button>
                </div>

                {resolved === true && (
                  <p className="su-success" role="status">
                    ✳ Wonderful! You're ready to continue.
                  </p>
                )}

                {resolved === false && (
                  <div className="su-unresolved">
                    <p>Let's prepare a report describing your issue.</p>

                    <a href="#issue-report" className="su-text-link">
                      Prepare issue report ↗
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ISSUE REPORT GENERATOR */

function IssueReport() {
  const [category, setCategory] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("");

  const report = [
    "SANGINI — SUPPORT REPORT",
    "",
    `Category: ${category}`,
    `Subject: ${subject}`,
    "",
    "Issue description:",
    description,
  ].join("\n");

  const copyReport = async () => {
    if (!category || !subject.trim() || !description.trim()) {
      setStatus("Please complete all fields.");
      return;
    }

    try {
      await navigator.clipboard.writeText(report);
      setStatus(
        "Report copied. You can now share it with the platform administrator.",
      );
    } catch {
      setStatus(
        "Clipboard unavailable. Select and copy the report preview manually.",
      );
    }
  };

  return (
    <section id="issue-report" className="su-report-section">
      <div className="su-container su-split su-reveal">
        <div className="su-report-copy">
          <span className="su-eyebrow">03 / YOUR VOICE MATTERS</span>

          <h2>
            Still need
            <br />
            <em>a little help?</em>
          </h2>

          <p>
            Tell us what's happening. A clear description makes it easier to
            understand and troubleshoot the issue.
          </p>

          <div className="su-report-note">
            <span>✳</span>

            <p>
              Never include your password, authentication token or other
              sensitive information.
            </p>
          </div>

          <span className="su-nepali">
            तपाईंको प्रतिक्रिया हाम्रो लागि महत्त्वपूर्ण छ।
          </span>
        </div>

        <form
          className="su-report-form"
          onSubmit={(e) => {
            e.preventDefault();
            copyReport();
          }}
        >
          <div className="su-card-header">
            <span>PREPARE AN ISSUE REPORT</span>
            <span>↗</span>
          </div>

          <label htmlFor="su-category">What is your issue related to?</label>

          <select
            id="su-category"
            value={category}
            required
            onChange={(e) => {
              setCategory(e.target.value);
              setStatus("");
            }}
          >
            <option value="">Select a category</option>

            {topics.map((topic) => (
              <option key={topic.title} value={topic.title}>
                {topic.title}
              </option>
            ))}
          </select>

          <label htmlFor="su-subject">Subject</label>

          <input
            id="su-subject"
            placeholder="A short summary of the issue"
            value={subject}
            maxLength={100}
            required
            onChange={(e) => {
              setSubject(e.target.value);
              setStatus("");
            }}
          />

          <label htmlFor="su-description">Describe what happened</label>

          <textarea
            id="su-description"
            rows={5}
            maxLength={1000}
            required
            placeholder="What were you trying to do? What happened instead?"
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              setStatus("");
            }}
          />

          <span className="su-character-count">
            {description.length}/1000 characters
          </span>

          <details className="su-report-preview">
            <summary>Preview your report</summary>
            <pre>{report}</pre>
          </details>

          <button type="submit" className="su-button">
            Copy issue report
            <i className="fa-regular fa-copy" />
          </button>

          <p className="su-form-note">
            This prepares a report for you to share. It does not automatically
            submit a support ticket.
          </p>

          {status && (
            <p className="su-report-status" role="status">
              {status}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

/* QUICK LINKS */

function QuickLinks() {
  const links = [
    {
      title: "Your account",
      description: "Return to your personal dashboard.",
      icon: "fa-user",
      link: "/apps",
    },
    {
      title: "Keep learning",
      description: "Explore the Knowledge Portal.",
      icon: "fa-graduation-cap",
      link: "/learn",
    },
    {
      title: "Explore Sangini",
      description: "Discover what the platform offers.",
      icon: "fa-compass",
      link: "/product",
    },
  ];

  return (
    <section className="su-container su-quick-links su-reveal">
      <div className="su-centered">
        <span className="su-eyebrow">04 / CONTINUE YOUR JOURNEY</span>

        <h2>
          Wherever you're
          <br />
          <em>headed next.</em>
        </h2>
      </div>

      <div className="su-quick-grid">
        {links.map((item) => (
          <Link key={item.title} to={item.link} className="su-quick-card">
            <div>
              <i className={`fa-solid ${item.icon}`} />
              <span>↗</span>
            </div>

            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* MAIN SUPPORT PAGE */

function SupportPage() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("su-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );

    document.querySelectorAll(".su-page .su-reveal").forEach((element) => {
      element.classList.add("su-animate");
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="su-page">
      <SupportHero />

      <div className="su-marquee" aria-hidden="true">
        <div className="su-marquee-track">
          {[0, 1].map((item) => (
            <span key={item}>
              Stay curious. ✳ Keep learning. ✳ We're here for you. ✳
            </span>
          ))}
        </div>
      </div>

      <TopicExplorer />
      <Troubleshooting />
      <IssueReport />
      <QuickLinks />

      <section className="su-final">
        <span className="su-eyebrow">YOUR JOURNEY IS YOURS</span>

        <h2>
          Never stop
          <br />
          <em>asking.</em>
        </h2>

        <p>Because every great journey begins with curiosity.</p>

        <Link to="/learn" className="su-button">
          Keep discovering ↗
        </Link>

        <span className="su-nepali">
          सिक्दै जानुहोस्। अगाडि बढ्दै जानुहोस्।
        </span>
      </section>
    </main>
  );
}

export default SupportPage;
