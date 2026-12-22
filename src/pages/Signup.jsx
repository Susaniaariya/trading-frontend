import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../styles/Auth.css";

const Signup = () => {
  const [inputValue, setInputValue] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const { username, email, password } = inputValue;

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
        "https://sangini-e893.onrender.com/signup",
        inputValue,
        { withCredentials: true },
      );

      const { success, message, token } = data;

      if (success && token) {
        localStorage.setItem("token", token);

        toast.success(message || "Welcome to Sangini!");

        setTimeout(() => {
          window.location.href = "/apps";
        }, 1000);

        return;
      }

      if (success) {
        toast.success("Account created. Please log in.");

        setTimeout(() => {
          window.location.href = "/login";
        }, 1000);

        return;
      }

      toast.error(message || "Unable to create account.");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    }

    setLoading(false);
  };

  return (
    <main className="sg-auth-page sg-auth-signup">
      {/* Himalayan photography */}
      <aside className="sg-auth-visual">
        <img
          src="/media/images/homeHero.png"
          alt="Himalayan mountains at sunrise"
          className="sg-auth-image"
        />

        <div className="sg-auth-overlay" />

        <div className="sg-auth-visual-content">
          <span>YOUR FUTURE. YOUR PACE.</span>

          <h2>
            Small steps.
            <br />
            Bigger
            <br />
            <em>dreams.</em>
          </h2>

          <p>जोखिम बिना लगानी सिक्नुहोस्</p>
        </div>

        <div className="sg-auth-image-footer">
          <span>SANGINI.</span>
          <span>LEARN · PRACTICE · GROW</span>
        </div>
      </aside>

      {/* Signup form */}
      <section className="sg-auth-content">
        <div className="sg-auth-form-wrap">
          <Link to="/" className="sg-auth-back">
            ← Back to home
          </Link>

          <div className="sg-auth-eyebrow">
            <span />A NEW BEGINNING
          </div>

          <h1 className="sg-auth-heading">
            Your future
            <br />
            <em>starts here.</em>
          </h1>

          <p className="sg-auth-description">
            Build your financial confidence, explore the market and learn
            without risking real money.
          </p>

          <form className="sg-auth-form" onSubmit={handleSubmit}>
            <div className="sg-auth-field">
              <label htmlFor="username">Username</label>

              <input
                id="username"
                type="text"
                name="username"
                value={username}
                placeholder="Choose your username"
                onChange={handleOnChange}
                autoComplete="username"
                required
              />
            </div>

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
                  placeholder="Create a password"
                  onChange={handleOnChange}
                  autoComplete="new-password"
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
              {loading ? "Creating account..." : "Create account"}

              <span aria-hidden="true">↗</span>
            </button>
          </form>

          <p className="sg-auth-switch">
            Already a member? <Link to="/login">Log in</Link>
          </p>

          <div className="sg-auth-note">
            Free to explore. No real money required.
          </div>
        </div>
      </section>

      <ToastContainer position="bottom-right" />
    </main>
  );
};

export default Signup;
