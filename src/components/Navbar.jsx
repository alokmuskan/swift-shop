
import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { Bars3Icon, XMarkIcon, MoonIcon, SunIcon } from "@heroicons/react/24/outline";

const navItems = [
  { name: "Home", to: "/" },
  { name: "Products", to: "/products" },
  { name: "Compare", to: "/compare" },
  { name: "Cart", to: "/cart" }
];

export default function Navbar({ theme, toggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <header className="bg-primary text-white shadow-md">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center space-x-2">
          <img src="/logo.svg" alt="Swift Shop Logo" className="h-8 w-8" />
          <span className="text-xl font-bold">Swift Shop</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-6">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                isActive
                  ? "underline underline-offset-4"
                  : "hover:opacity-80"
              }
            >
              {item.name}
            </NavLink>
          ))}
          <button
            onClick={toggleTheme}
            className="p-1 rounded hover:bg-primary/80"
            aria-label="Toggle Theme"
          >
            {theme === "light" ? (
              <MoonIcon className="h-5 w-5" />
            ) : (
              <SunIcon className="h-5 w-5" />
            )}
          </button>
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-1 rounded hover:bg-primary/80"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          {mobileOpen ? (
            <XMarkIcon className="h-6 w-6 text-white" />
          ) : (
            <Bars3Icon className="h-6 w-6 text-white" />
          )}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <nav className="md:hidden bg-primary/90 text-white px-4 pb-4">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className="block py-2"
              onClick={() => setMobileOpen(false)}
            >
              {item.name}
            </NavLink>
          ))}
          <button
            onClick={toggleTheme}
            className="flex items-center py-2"
          >
            {theme === "light" ? (
              <MoonIcon className="h-5 w-5 mr-2" />
            ) : (
              <SunIcon className="h-5 w-5 mr-2" />
            )}
            <span>{theme === "light" ? "Dark" : "Light"} Mode</span>
          </button>
        </nav>
      )}
    </header>
  );
}
