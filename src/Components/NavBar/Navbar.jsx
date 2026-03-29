// src/components/Navbar.jsx
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="w-full bg-white shadow-sm fixed top-0 left-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center pl-3 md:pl-8">
            <a href="/" className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-md bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg md:h-10 md:w-10">
                A
              </div>
              <span className="text-lg md:text-xl font-semibold tracking-tight text-gray-800">
                AVLR-VISION
              </span>
            </a>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex md:items-center md:space-x-6">
            {links.map((l) => (
              <a
                key={l.name}
                href={l.href}
                className="text-gray-700 hover:text-indigo-600 transition-colors text-sm font-medium"
              >
                {l.name}
              </a>
            ))}
          </nav>

          {/* Mobile controls */}
          <div className="flex items-center md:hidden pr-2">
            <button
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex items-center justify-center rounded-md p-2 text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {/* Hamburger / X icon */}
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                {open ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 8h16M4 16h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu (collapsible) */}
      <div
        className={`md:hidden transition-all duration-300 ${
          open ? "max-h-60 opacity-100" : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <div className="space-y-1 px-4 pt-4 pb-5 bg-white shadow-inner">
          {links.map((l) => (
            <a
              key={l.name}
              href={l.href}
              className="block rounded-md px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-100"
              onClick={() => setOpen(false)}
            >
              {l.name}
            </a>
          ))}
          <a
            href="/signin"
            className="block rounded-md border border-indigo-600 px-3 py-2 text-base font-medium text-indigo-600 text-center hover:bg-indigo-50"
            onClick={() => setOpen(false)}
          >
            Sign in
          </a>
        </div>
      </div>
    </header>
  );
}
