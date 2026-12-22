import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const initialStocks = [
  { symbol: "NABIL", name: "Nabil Bank", price: 485 },
  { symbol: "NICA", name: "NIC Asia Bank", price: 620 },
  { symbol: "HDL", name: "Himalayan Distillery", price: 1120 },
];

const ranges = {
  "1D": [0.99, 1.01, 0.98, 1.02, 1.01, 1],
  "1W": [0.95, 0.98, 0.97, 1.02, 0.99, 1],
  "1M": [0.9, 0.94, 0.92, 0.98, 0.97, 1],
  "1Y": [0.8, 0.87, 0.85, 0.94, 0.91, 1],
};

function Stats() {
  const [stocks, setStocks] = useState(initialStocks);
  const [selected, setSelected] = useState("NABIL");
  const [period, setPeriod] = useState("1W");
  const [running, setRunning] = useState(true);

  useEffect(() => {
    if (!running) return;

    const timer = setInterval(() => {
      setStocks((previous) =>
        previous.map((stock) => ({
          ...stock,
          price: Math.max(
            1,
            Number(
              (stock.price * (1 + (Math.random() - 0.5) * 0.008)).toFixed(2),
            ),
          ),
        })),
      );
    }, 2000);

    return () => clearInterval(timer);
  }, [running]);

  const stock = stocks.find((item) => item.symbol === selected);

  const original = initialStocks.find((item) => item.symbol === selected);

  const change = ((stock.price - original.price) / original.price) * 100;

  const values = ranges[period].map((value) => value * original.price);

  values[values.length - 1] = stock.price;

  const min = Math.min(...values) * 0.99;
  const max = Math.max(...values) * 1.01;

  const points = values.map((value, index) => {
    const x = 10 + (index / (values.length - 1)) * 380;
    const y = 150 - ((value - min) / (max - min)) * 130;

    return `${x},${y}`;
  });

  return (
    <section className="sh-section sh-market">
      <div className="sh-container">
        <div className="sh-section-label">
          <span>02 / EXPERIENCE THE MARKET</span>
          <span lang="ne">हाम्रो भविष्य, हाम्रै हातमा</span>
        </div>

        <div className="sh-split">
          <div>
            <h2 className="sh-heading">
              Confidence
              <br />
              comes with
              <br />
              <em>practice.</em>
            </h2>

            <p className="sh-copy">
              Real curiosity. Virtual money. Explore the market, make mistakes
              and learn without risking a single rupee.
            </p>

            <div className="sh-market-points">
              <div>
                <span>01</span>
                <div>
                  <h3>Practice with no pressure</h3>
                  <p>Discover how trading works in a simulated environment.</p>
                </div>
              </div>

              <div>
                <span>02</span>
                <div>
                  <h3>Learn while you trade</h3>
                  <p>
                    Develop your understanding through interactive lessons and
                    quizzes.
                  </p>
                </div>
              </div>

              <div>
                <span>03</span>
                <div>
                  <h3>Built for curious Nepalis</h3>
                  <p>
                    Designed for students, beginners and anyone interested in
                    investing.
                  </p>
                </div>
              </div>
            </div>

            <Link to="/apps" className="sh-button">
              Explore the simulator <span>↗</span>
            </Link>
          </div>

          <div className="sh-market-demo">
            <div className="sh-demo-top">
              <div>
                <span className="sh-eyebrow">SANGINI / MARKET LAB</span>
                <h3>Market preview</h3>
              </div>

              <button
                type="button"
                className="sh-live-button"
                onClick={() => setRunning(!running)}
                aria-label={
                  running ? "Pause simulated prices" : "Resume simulated prices"
                }
              >
                <span className={running ? "sh-live-dot" : "sh-paused-dot"} />
                {running ? "Pause" : "Resume"}
              </button>
            </div>

            <div className="sh-stock-options">
              {stocks.map((item) => (
                <button
                  type="button"
                  key={item.symbol}
                  className={selected === item.symbol ? "sh-option-active" : ""}
                  aria-pressed={selected === item.symbol}
                  onClick={() => setSelected(item.symbol)}
                >
                  {item.symbol}
                </button>
              ))}
            </div>

            <p className="sh-stock-name">{stock.name}</p>

            <div className="sh-stock-price">रु {stock.price.toFixed(2)}</div>

            <span className={change >= 0 ? "sh-positive" : "sh-negative"}>
              {change >= 0 ? "+" : ""}
              {change.toFixed(2)}% since demo started
            </span>

            <svg
              viewBox="0 0 400 170"
              className="sh-market-chart"
              role="img"
              aria-label={`Illustrative ${period} stock price chart`}
            >
              <defs>
                <linearGradient id="shChartFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ae8b83" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#ae8b83" stopOpacity="0" />
                </linearGradient>
              </defs>

              {[20, 60, 100, 140].map((y) => (
                <line
                  key={y}
                  x1="0"
                  y1={y}
                  x2="400"
                  y2={y}
                  stroke="#ae8b8335"
                  strokeDasharray="4 5"
                />
              ))}

              <polygon
                points={`10,170 ${points.join(" ")} 390,170`}
                fill="url(#shChartFill)"
              />

              <polyline
                points={points.join(" ")}
                fill="none"
                stroke="#89635b"
                strokeWidth="3"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            </svg>

            <div className="sh-periods">
              {Object.keys(ranges).map((range) => (
                <button
                  type="button"
                  key={range}
                  onClick={() => setPeriod(range)}
                  aria-pressed={period === range}
                  className={period === range ? "sh-option-active" : ""}
                >
                  {range}
                </button>
              ))}
            </div>

            <div className="sh-demo-footer">
              <span>Illustrative prices and history only.</span>
              <span>Updates every 2s when running.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Stats;
