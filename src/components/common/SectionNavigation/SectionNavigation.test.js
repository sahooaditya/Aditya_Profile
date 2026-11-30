import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import SectionNavigation from "./SectionNavigation";
import Navbar from "../../layout/Navbar/Navbar";
import { navItems } from "../../../data/portfolioData";

test("section shortcuts link to every section and follow scrolling", () => {
  Object.defineProperty(document.documentElement, "scrollHeight", { configurable: true, value: 5000 });
  const animationFrame = jest.spyOn(window, "requestAnimationFrame").mockImplementation((callback) => {
    callback();
    return 1;
  });
  let sectionTops = [0, 1200, 1800, 2400, 3000, 3600, 4200, 4800];
  const sections = navItems.map((item, index) => {
    const section = document.createElement("section");
    section.id = item.href.slice(1);
    section.getBoundingClientRect = () => ({ top: sectionTops[index] });
    document.body.appendChild(section);
    return section;
  });
  const { unmount } = render(<SectionNavigation />);

  navItems.forEach((item) => {
    expect(screen.getByRole("link", { name: `Go to ${item.label}` })).toHaveAttribute("href", item.href);
  });
  expect(screen.getByRole("link", { name: "Go to Home" })).toHaveAttribute("aria-current", "location");
  sectionTops = [-1200, 0, 600, 1200, 1800, 2400, 3000, 3600];
  fireEvent.scroll(window);
  expect(screen.getByRole("link", { name: "Go to About" })).toHaveAttribute("aria-current", "location");
  expect(screen.getByRole("link", { name: "Go to Home" })).not.toHaveAttribute("aria-current");

  unmount();
  sections.forEach((section) => section.remove());
  animationFrame.mockRestore();
});

test("mobile menu closes after section selection and Escape", () => {
  render(<Navbar theme="dark" onThemeToggle={() => {}} />);
  fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
  expect(screen.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
  fireEvent.click(screen.getByRole("link", { name: "Gallery" }));
  expect(screen.getByRole("button", { name: "Open menu" })).toHaveAttribute("aria-expanded", "false");
  fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
  fireEvent.keyDown(document, { key: "Escape" });
  expect(screen.getByRole("button", { name: "Open menu" })).toHaveFocus();
});

test("navbar changes appearance on scroll and returns to plain at the top", () => {
  const originalScrollY = Object.getOwnPropertyDescriptor(window, "scrollY");
  Object.defineProperty(window, "scrollY", { configurable: true, value: 0 });
  const { container } = render(<Navbar theme="dark" onThemeToggle={() => {}} />);
  const header = container.querySelector("header");
  expect(header).not.toHaveClass("is-scrolled");
  Object.defineProperty(window, "scrollY", { configurable: true, value: 100 });
  fireEvent.scroll(window);
  expect(header).toHaveClass("is-scrolled");
  Object.defineProperty(window, "scrollY", { configurable: true, value: 0 });
  fireEvent.scroll(window);
  expect(header).not.toHaveClass("is-scrolled");
  Object.defineProperty(window, "scrollY", originalScrollY);
});
