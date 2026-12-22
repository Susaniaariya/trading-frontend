import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../styles/Auth.css";

const Login = () => {
  const [inputValue, setInputValue] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const { email, password } = inputValue;

  const handleOnChange = (e) => {
    const { name, value } = e.target;

    setInputValue((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {
      const { data } = await axios.post(
        "https://sangini-e893.onrender.com/login",
        inputValue,
        { withCredentials: true },
      );

      const { success, message, token } = data;

      if (success && token) {
        localStorage.setItem("token", token);

        toast.success(message || "Welcome back!");

        setTimeout(() => {
          window.location.href = "/apps";
        }, 1000);

        return;
      }

      toast.error(
        success
          ? "Authentication token was not received."
          : message || "Unable to log in.",
      );
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    }

    setLoading(false);
  };

  return (
    <main className="sg-auth-page">
      {/* Login form */}
      <section className="sg-auth-content">
        <div className="sg-auth-form-wrap">
          <Link to="/" className="sg-auth-back">
            ← Back to home
          </Link>

          <div className="sg-auth-eyebrow">
            <span />
            YOUR FINANCIAL JOURNEY
          </div>

          <h1 className="sg-auth-heading">
            Welcome
            <br />
            <em>back.</em>
          </h1>

          <p className="sg-auth-description">
            Continue learning, investing and growing at your own pace.
          </p>

          <form className="sg-auth-form" onSubmit={handleSubmit}>
            <div className="sg-auth-field">
              <label htmlFor="email">Email address</label>

              <input
                id="email"
                type="email"
                name="email"
                value={email}
                placeholder="Enter your email"
                onChange={handleOnChange}
                autoComplete="email"
                required
              />
            </div>

            <div className="sg-auth-field">
              <label htmlFor="password">Password</label>

              <div className="sg-auth-password">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={password}
                  placeholder="Enter your password"
                  onChange={handleOnChange}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="sg-auth-password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <button type="submit" className="sg-auth-submit" disabled={loading}>
              {loading ? "Logging in..." : "Log in"}
              <span aria-hidden="true">↗</span>
            </button>
          </form>

          <p className="sg-auth-switch">
            New to Sangini? <Link to="/signup">Create an account</Link>
          </p>

          <div className="sg-auth-note">
            Learn freely. Invest virtually. Grow confidently.
          </div>
        </div>
      </section>

      {/* Himalayan photography */}
      <aside className="sg-auth-visual">
        <img
          src="/media/images/homeHero.png"
          alt="Himalayan mountains at sunrise"
          className="sg-auth-image"
        />

        <div className="sg-auth-overlay" />

        <div className="sg-auth-visual-content">
          <span>ROOTED IN NEPAL</span>

          <h2>
            Every journey
            <br />
            begins with
            <br />
            <em>a small step.</em>
          </h2>

          <p>संगिनी — तपाईंको लगानी साथी</p>
        </div>

        <div className="sg-auth-image-footer">
          <span>SANGINI.</span>
          <span>LEARN · PRACTICE · GROW</span>
        </div>
      </aside>

      <ToastContainer position="bottom-right" />
    </main>
  );
};

export default Login;
