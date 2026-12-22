import React, { useState } from "react";
import { Link } from "react-router-dom";

const questions = [
  {
    question: "What does owning a share of a company mean?",
    options: [
      "You own the entire company",
      "You own a small part of the company",
      "You have borrowed money from the company",
    ],
    correct: 1,
    explanation: "A share represents partial ownership in a company.",
  },
  {
    question: "What does diversification mean?",
    options: [
      "Putting all your money into one stock",
      "Buying only expensive stocks",
      "Spreading investments across different assets",
    ],
    correct: 2,
    explanation:
      "Diversification spreads exposure across different investments and can help reduce risk.",
  },
  {
    question: "What money do you use in Sangini?",
    options: ["Virtual money", "Real money from your bank", "Borrowed money"],
    correct: 0,
    explanation:
      "Sangini uses simulated money so you can practice without risking real funds.",
  },
];

function Education() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = questions[current];

  const selectAnswer = (index) => {
    if (selected !== null) return;

    setSelected(index);

    if (index === question.correct) {
      setScore((previous) => previous + 10);
    }
  };

  const nextQuestion = () => {
    if (current === questions.length - 1) {
      setFinished(true);
      return;
    }

    setCurrent((previous) => previous + 1);
    setSelected(null);
  };

  const restart = () => {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  const completed = finished
    ? questions.length
    : current + (selected !== null ? 1 : 0);

  const progress = (completed / questions.length) * 100;

  return (
    <section className="sh-section sh-education">
      <div className="sh-container">
        <div className="sh-section-label">
          <span>04 / NEVER STOP LEARNING</span>
          <span lang="ne">सिक्नुहोस् र अघि बढ्नुहोस्</span>
        </div>

        <div className="sh-split sh-education-layout">
          <div className="sh-quiz">
            <div className="sh-quiz-top">
              <div>
                <span className="sh-eyebrow">KNOWLEDGE PORTAL / PREVIEW</span>
                <h3>Market fundamentals</h3>
              </div>

              <span className="sh-xp">{score} XP</span>
            </div>

            <div
              className="sh-progress"
              role="progressbar"
              aria-label="Quiz progress"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div style={{ width: `${progress}%` }} />
            </div>

            {!finished ? (
              <>
                <span className="sh-question-number">
                  QUESTION {current + 1} OF {questions.length}
                </span>

                <h4>{question.question}</h4>

                <div className="sh-quiz-options">
                  {question.options.map((option, index) => {
                    let result = "";

                    if (selected !== null) {
                      if (index === question.correct) {
                        result = "sh-answer-correct";
                      } else if (index === selected) {
                        result = "sh-answer-wrong";
                      }
                    }

                    return (
                      <button
                        type="button"
                        key={option}
                        disabled={selected !== null}
                        className={result}
                        onClick={() => selectAnswer(index)}
                      >
                        <span className="sh-answer-letter">
                          {String.fromCharCode(65 + index)}
                        </span>

                        <span>{option}</span>

                        {selected !== null && index === question.correct && (
                          <span>✓</span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {selected !== null && (
                  <div className="sh-quiz-feedback" role="status">
                    <strong>
                      {selected === question.correct
                        ? "Beautifully done! +10 XP"
                        : "Every mistake is a chance to learn."}
                    </strong>

                    <p>{question.explanation}</p>

                    <button
                      type="button"
                      className="sh-quiz-next"
                      onClick={nextQuestion}
                    >
                      {current === questions.length - 1
                        ? "See your results"
                        : "Next question"}{" "}
                      ↗
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="sh-quiz-result">
                <span className="sh-result-star">✳</span>

                <h4>Look at you grow.</h4>

                <p>
                  You earned {score} out of 30 XP. Every lesson is another step
                  forward.
                </p>

                <button
                  type="button"
                  className="sh-quiz-next"
                  onClick={restart}
                >
                  Try again ↻
                </button>

                <Link to="/learn" className="sh-text-link">
                  Explore all lessons ↗
                </Link>
              </div>
            )}

            <p className="sh-quiz-note">
              Demo quiz — these points are not saved to your account.
            </p>
          </div>

          <div>
            <h2 className="sh-heading">
              Curiosity
              <br />
              looks good
              <br />
              <em>on you.</em>
            </h2>

            <p className="sh-copy">
              Discover the world of investing, one lesson at a time. Our
              Knowledge Portal makes financial education interactive, rewarding
              and accessible.
            </p>

            <ul className="sh-checklist">
              <li>
                <span>✓</span> Interactive quiz levels
              </li>
              <li>
                <span>✓</span> Earn points as you learn
              </li>
              <li>
                <span>✓</span> Unlock new challenges
              </li>
              <li>
                <span>✓</span> Save your learning progress
              </li>
            </ul>

            <Link to="/learn" className="sh-button">
              Start learning <span>↗</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
