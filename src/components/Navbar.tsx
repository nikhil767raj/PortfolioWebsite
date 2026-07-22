import { useState, type MouseEvent } from "react";
import { navItems } from "../data/portfolio";
import { useActiveSection } from "../hooks/useActiveSection";
import { useScrolled } from "../hooks/useScrolled";
import { ThemeToggle } from "./ThemeToggle";
import { CloseIcon, MenuIcon } from "./icons";

const sectionIds = navItems.map((item) => item.href);

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const offsetTop = el.offsetTop - 88;
  window.scrollTo({ top: offsetTop, behavior: "smooth" });
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeId = useActiveSection(sectionIds);
  const isScrolled = useScrolled(20);

  const handleNavClick = (event: MouseEvent, href: string) => {
    event.preventDefault();
    scrollToSection(href);
    setMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-300 ${
        isScrolled
          ? "border-zinc-200 bg-white/80 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/80"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="container mx-auto max-w-5xl px-6">
        <div className="flex items-center justify-between py-5">
          <a
            href="#"
            onClick={(event) => {
              event.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="font-display text-lg font-semibold tracking-tight text-zinc-900 dark:text-white"
          >
            Nikhil Raj
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={`#${item.href}`}
                onClick={(event) => handleNavClick(event, item.href)}
                className={`nav-link text-sm font-medium transition-colors ${
                  activeId === item.href
                    ? "active text-indigo-600 dark:text-indigo-400"
                    : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                }`}
              >
                {item.label}
              </a>
            ))}
            <ThemeToggle />
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              className="flex h-9 w-9 items-center justify-center text-zinc-600 dark:text-zinc-300"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label="Toggle menu"
            >
              {menuOpen ? (
                <CloseIcon className="h-6 w-6" />
              ) : (
                <MenuIcon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="flex flex-col gap-1 pb-6 md:hidden">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={`#${item.href}`}
                onClick={(event) => handleNavClick(event, item.href)}
                className={`rounded-md px-3 py-2 text-sm font-medium ${
                  activeId === item.href
                    ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400"
                    : "text-zinc-600 dark:text-zinc-300"
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
