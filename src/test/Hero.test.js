import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Hero from "../landing_page/home/Hero";

jest.mock(
  "react-router-dom",
  () => ({
    useNavigate: () => jest.fn(),
  }),
  { virtual: true },
);

describe("Hero Component", () => {
  test("renders hero image", () => {
    render(<Hero />);

    const heroImage = screen.getByAltText("Sangini investment simulator");

    expect(heroImage).toBeInTheDocument();

    expect(heroImage).toHaveAttribute("src", "/media/images/homeHero.png");
  });

  test("renders primary action button", () => {
    render(<Hero />);

    const button = screen.getByRole("button", {
      name: /begin your journey/i,
    });

    expect(button).toBeInTheDocument();
    expect(button).toHaveClass("hero-btn-primary");
  });

  test("renders login button", () => {
    render(<Hero />);

    const loginButton = screen.getByRole("button", {
      name: /log in/i,
    });

    expect(loginButton).toBeInTheDocument();
  });
});
