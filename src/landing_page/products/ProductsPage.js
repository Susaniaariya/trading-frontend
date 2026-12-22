import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./ProductPage.css";

const initialStocks = [
  { symbol: "NABIL", name: "Nabil Bank", price: 485 },
  { symbol: "NICA", name: "NIC Asia Bank", price: 620 },
  { symbol: "HDL", name: "Himalayan Distillery", price: 1120 },
];

const features = [
  {
    title: "Trading",
    heading: "Make your first move.",
    description:
      "Explore the market, discover stocks and practice trading without risking real money.",
    image: "/media/images/kite.png",
    link: "/apps",
  },
  {
    title: "Portfolio",
    heading: "Watch your confidence grow.",
    description:
      "Track your holdings, average buy price, portfolio value and order history.",
    image: "/media/images/console.png",
    link: "/apps",
  },
  {
    title: "Learning",
    heading: "Curiosity pays off.",
    description:
      "Complete interactive quizzes, earn points and unlock new levels.",
    image: "/media/images/varsity.png",
    link: "/learn",
  },
  {
    title: "Watchlist",
    heading: "Stay ahead of the movement.",
    description:
      "Explore simulated stock prices and market movements every two seconds.",
    image: "/media/images/coin.png",
    link: "/apps",
  },
];

function TradingDemo() {
  const [stocks, setStocks] = useState(initialStocks);
  const [selected, setSelected] = useState("NABIL");
  const [balance, setBalance] = useState(10000);
  const [quantity, setQuantity] = useState(1);
  const [holdings, setHoldings] = useState({});
  const [message, setMessage] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      setStocks((previous) =>
        previous.map((stock) => {
          const change = (Math.random() - 0.5) * 8;

          return {
            ...stock,
            price: Math.max(1, stock.price + change),
            change,
          };
        }),
      );
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  const stock = stocks.find((s) => s.symbol === selected);
  const cost = stock.price * quantity;
  const owned = holdings[selected] || 0;

  const format = (value) =>
    value.toLocaleString("en-NP", {
      maximumFractionDigits: 2,
      minimumFractionDigits: 2,
    });

  const buy = () => {
    if (cost > balance) {
      setMessage("Not enough virtual funds.");
      return;
    }

    setBalance((prev) => prev - cost);
    setHoldings((prev) => ({
      ...prev,
      [selected]: owned + quantity,
    }));

    setMessage(`Purchased ${quantity} shares of ${selected}.`);
  };

  const sell = () => {
    if (owned < quantity) {
      setMessage("You do not own enough shares.");
      return;
    }

    setBalance((prev) => prev + cost);
    setHoldings((prev) => ({
      ...prev,
      [selected]: owned - quantity,
    }));

    setMessage(`Sold ${quantity} shares of ${selected}.`);
  };

  const portfolioValue = stocks.reduce(
    (total, s) => total + s.price * (holdings[s.symbol] || 0),
    0,
  );

  return (
    <div className="sp-terminal">
      <div className="sp-terminal-header">
        <span>SANGINI / MARKET LAB</span>
        <span className="sp-live">
          <i /> SIMULATION
        </span>
      </div>

      <div className="sp-balance">
        <span>YOUR VIRTUAL BALANCE</span>
        <h3>रु {format(balance)}</h3>
        <p>Portfolio value: रु {format(portfolioValue)}</p>
      </div>

      <div className="sp-stock-list">
        {stocks.map((s) => (
          <button
            key={s.symbol}
            className={`sp-stock ${selected === s.symbol ? "active" : ""}`}
            onClick={() => {
              setSelected(s.symbol);
              setMessage("");
            }}
          >
            <div>
              <strong>{s.symbol}</strong>
              <small>{s.name}</small>
            </div>

            <div>
              <strong>रु {format(s.price)}</strong>
              <small
                className={(s.change || 0) >= 0 ? "sp-positive" : "sp-negative"}
              >
                {(s.change || 0) >= 0 ? "↗" : "↘"}{" "}
                {Math.abs(s.change || 0).toFixed(2)}
              </small>
            </div>
          </button>
        ))}
      </div>

      <div className="sp-order">
        <div className="sp-order-row">
          <span>Quantity</span>

          <div className="sp-quantity">
            <button
              aria-label="Decrease quantity"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            >
              −
            </button>

            <strong>{quantity}</strong>

            <button
              aria-label="Increase quantity"
              onClick={() => setQuantity((q) => q + 1)}
            >
              +
            </button>
          </div>
        </div>

        <div className="sp-order-row">
          <span>Estimated total</span>
          <strong>रु {format(cost)}</strong>
        </div>

        <div className="sp-order-row">
          <span>Shares owned</span>
          <strong>{owned}</strong>
        </div>

        <div className="sp-trade-actions">
          <button onClick={buy} disabled={cost > balance}>
            Buy shares ↗
          </button>

          <button onClick={sell} disabled={owned < quantity}>
            Sell shares
          </button>
        </div>

        <p className="sp-message" role="status">
          {message || "Practice freely. No real money involved."}
        </p>

        <button
          className="sp-reset"
          onClick={() => {
            setBalance(10000);
            setHoldings({});
            setQuantity(1);
            setMessage("Demo portfolio reset.");
          }}
        >
          ↻ Reset demo
        </button>
      </div>
    </div>
  );
}

function KnowledgeDemo() {
  const questions = [
    {
      question: "What does owning a stock mean?",
      options: [
        "Owning a part of a company",
        "Lending money to a bank",
        "Receiving guaranteed profits",
      ],
      correct: 0,
      explanation: "A stock represents partial ownership of a company.",
    },
    {
      question: "What is diversification?",
      options: [
        "Buying only one stock",
        "Spreading investments across assets",
        "Selling every investment",
      ],
      correct: 1,
      explanation:
        "Diversification spreads investment exposure across different assets.",
    },
    {
      question: "What is a stock market simulator?",
      options: [
        "A guaranteed income source",
        "A real bank account",
        "A platform for practicing virtual trades",
      ],
      correct: 2,
      explanation:
        "A simulator lets you practice trading without using real money.",
    },
  ];

  const [current, setCurrent] = useState(0);
  const [answer, setAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = questions[current];

  const choose = (index) => {
    if (answer !== null) return;

    setAnswer(index);

    if (index === question.correct) {
      setScore((s) => s + 10);
    }
  };

  const next = () => {
    if (current === questions.length - 1) {
      setFinished(true);
    } else {
      setCurrent((c) => c + 1);
      setAnswer(null);
    }
  };

  return (
    <div className="sp-quiz">
      <div className="sp-quiz-top">
        <span>KNOWLEDGE CHALLENGE</span>
        <strong>{score} XP</strong>
      </div>

      <div className="sp-progress">
        <div
          style={{
            width: `${
              finished
                ? 100
                : ((current + (answer !== null ? 1 : 0)) / questions.length) *
                  100
            }%`,
          }}
        />
      </div>

      {finished ? (
        <div className="sp-quiz-result">
          <span className="sp-result-star">✳</span>
          <h3>Look at you grow.</h3>
          <p>You earned {score} out of 30 XP!</p>

          <Link to="/learn" className="sp-button">
            Continue learning ↗
          </Link>

          <button
            className="sp-reset"
            onClick={() => {
              setCurrent(0);
              setScore(0);
              setAnswer(null);
              setFinished(false);
            }}
          >
            Try again
          </button>
        </div>
      ) : (
        <>
          <span className="sp-question-number">
            QUESTION 0{current + 1} / 03
          </span>

          <h3>{question.question}</h3>

          <div className="sp-options">
            {question.options.map((option, index) => (
              <button
                key={option}
                disabled={answer !== null}
                onClick={() => choose(index)}
                className={
                  answer !== null && index === question.correct
                    ? "correct"
                    : answer === index
                      ? "incorrect"
                      : ""
                }
              >
                <span>{String.fromCharCode(65 + index)}.</span>
                {option}
              </button>
            ))}
          </div>

          {answer !== null && (
            <div className="sp-feedback" role="status">
              <strong>
                {answer === question.correct
                  ? "Correct! +10 XP"
                  : "A little learning moment."}
              </strong>

              <p>{question.explanation}</p>

              <button className="sp-button" onClick={next}>
                {current === questions.length - 1
                  ? "See results"
                  : "Next question"}{" "}
                ↗
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function ProductPage() {
  const [active, setActive] = useState(0);
  const feature = features[active];

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("sp-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );

    const elements = document.querySelectorAll(".sp-reveal");

    elements.forEach((element) => {
      element.classList.add("sp-animate");
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="sp-page">
      {/* HERO */}
      <section className="sp-hero">
        <div className="sp-container sp-hero-grid">
          <div className="sp-hero-content">
            <span className="sp-eyebrow">THE SANGINI EXPERIENCE — 01</span>

            <h1>
              Invest in
              <br />
              your <em>confidence.</em>
            </h1>

            <p>
              Real learning. Virtual money. A world of possibilities waiting to
              be explored.
            </p>

            <a href="#market-lab" className="sp-button">
              Experience Sangini ↗
            </a>

            <span className="sp-nepali">
              सिक्नुहोस्। अभ्यास गर्नुहोस्। अगाडि बढ्नुहोस्।
            </span>
          </div>

          <div className="sp-hero-visual">
            <img src="/media/images/homeHero.png" alt="Himalayan landscape" />

            <div className="sp-floating-card">
              <span>YOUR JOURNEY STARTS HERE</span>
              <strong>रु 10,000</strong>
              <p>Virtual starting balance</p>

              <svg viewBox="0 0 300 90" aria-hidden="true">
                <path
                  d="M0 80 L35 65 L70 72 L110 35 L145 48 L180 20 L215 35 L260 10 L300 0"
                  fill="none"
                  stroke="#876355"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </div>

        <div className="sp-hero-bottom">
          <span>ROOTED IN NEPAL.</span>
          <span>BUILT FOR YOUR FUTURE.</span>
        </div>
      </section>

      {/* MOVING TEXT */}
      <div className="sp-marquee" aria-hidden="true">
        <div className="sp-marquee-track">
          {[0, 1].map((item) => (
            <span key={item}>
              Learn freely. ✳ Practice confidently. ✳ Grow at your own pace. ✳
            </span>
          ))}
        </div>
      </div>

      {/* INTERACTIVE TRADING */}
      <section
        id="market-lab"
        className="sp-container sp-demo-section sp-reveal"
      >
        <div className="sp-demo-copy">
          <span className="sp-eyebrow">01 / THE MARKET LAB</span>

          <h2>
            Less fear.
            <br />
            More <em>discovery.</em>
          </h2>

          <p>
            Experience the stock market before investing real money. Start with
            रु 10,000 in virtual funds and explore what trading feels like.
          </p>

          <p>
            Select a stock, buy shares and watch your simulated portfolio
            change.
          </p>

          <div className="sp-mini-stats">
            <div>
              <strong>2s</strong>
              <span>Price updates</span>
            </div>
            <div>
              <strong>रु 0</strong>
              <span>Real money at risk</span>
            </div>
          </div>
        </div>

        <TradingDemo />
      </section>

      {/* PRODUCT TABS */}
      <section className="sp-showcase">
        <div className="sp-container">
          <div className="sp-centered sp-reveal">
            <span className="sp-eyebrow">02 / EXPLORE THE PLATFORM</span>

            <h2>
              One platform.
              <br />
              Endless <em>possibilities.</em>
            </h2>
          </div>

          <div className="sp-tabs">
            {features.map((item, index) => (
              <button
                key={item.title}
                className={active === index ? "active" : ""}
                aria-pressed={active === index}
                onClick={() => setActive(index)}
              >
                <span>0{index + 1}</span>
                {item.title}
              </button>
            ))}
          </div>

          <div className="sp-feature-panel" key={active}>
            <div className="sp-feature-image">
              <img src={feature.image} alt={feature.title} />
            </div>

            <div className="sp-feature-copy">
              <span className="sp-eyebrow">DISCOVER / 0{active + 1}</span>

              <h3>{feature.heading}</h3>
              <p>{feature.description}</p>

              <Link to={feature.link} className="sp-button">
                Explore {feature.title} ↗
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE QUIZ */}
      <section className="sp-container sp-quiz-section sp-reveal">
        <div>
          <span className="sp-eyebrow">03 / THE KNOWLEDGE PORTAL</span>

          <h2>
            A little wiser.
            <br />
            Every <em>day.</em>
          </h2>

          <p>
            Financial education doesn't have to feel like homework. Challenge
            yourself, earn points and discover something new.
          </p>

          <p>Ready to test your knowledge?</p>
        </div>

        <KnowledgeDemo />
      </section>

      {/* FINAL CTA */}
      <section className="sp-final">
        <span className="sp-eyebrow">YOUR NEXT CHAPTER</span>

        <h2>
          Big dreams.
          <br />
          Small <em>beginnings.</em>
        </h2>

        <p>Your financial journey belongs to you.</p>

        <Link to="/signup" className="sp-button">
          Get started for free ↗
        </Link>

        <span className="sp-nepali">तपाईंको भविष्य, तपाईंको हातमा।</span>
      </section>
    </main>
  );
}

export default ProductPage;
