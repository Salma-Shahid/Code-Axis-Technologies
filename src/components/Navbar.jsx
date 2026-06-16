import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks } from "../data/siteData";
import ThemeToggle from "./ThemeToggle";
import { MenuIcon, CloseIcon } from "./Icon";
import logo from "../assets/code-axis-logo.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 dark:bg-brand-black/90 backdrop-blur-md shadow-sm border-b border-brand-grey-400/20 dark:border-brand-grey-700/50"
          : "bg-transparent"
      }`}
    >
      <nav className="section-container" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link to="/" className="flex items-center gap-2 group">
           
            <img src={logo} alt="logo " className="w-8 rounded-lg" />
            <div className="hidden sm:block">
              <span className="font-bold text-lg">Code Axis</span>
              <span className="block text-xs text-brand-grey-600 -mt-0.5">
                Technologies
              </span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-brand-grey-400 ${
                  location.pathname === link.path
                    ? "text-brand-black dark:text-brand-white"
                    : "text-brand-grey-700 dark:text-brand-grey-400"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              to="/login"
              className="hidden sm:inline-flex btn-secondary text-sm py-2 px-4"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="hidden sm:inline-flex btn-primary text-sm py-2 px-4"
            >
              Sign Up
            </Link>
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-brand-grey-900/5 dark:hover:bg-brand-white/10"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden overflow-hidden border-t border-brand-grey-400/20 dark:border-brand-grey-700/50"
            >
              <div className="py-4 space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                      location.pathname === link.path
                        ? "bg-brand-grey-900/5 dark:bg-brand-white/10 text-brand-black dark:text-brand-white"
                        : "text-brand-grey-700 dark:text-brand-grey-400 hover:bg-brand-grey-900/5 dark:hover:bg-brand-white/10"
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="flex gap-3 px-4 pt-4 sm:hidden">
                  <Link
                    to="/login"
                    className="flex-1 btn-secondary text-sm py-2 text-center"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className="flex-1 btn-primary text-sm py-2 text-center"
                  >
                    Sign Up
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
