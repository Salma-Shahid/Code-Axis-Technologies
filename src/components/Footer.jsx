import { useState } from "react";
import { Link } from "react-router-dom";
import { footerLinks, socialLinks } from "../data/siteData";
import { useNotificationStore } from "../store/useStore";
import logo from "../assets/code-axis-logo.png";

export default function Footer() {
  const [email, setEmail] = useState("");
  const { showNotification } = useNotificationStore();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showNotification("Please enter a valid email address.", "error");
      return;
    }
    showNotification("Thank you for subscribing to our newsletter!");
    setEmail("");
  };

  return (
    <footer className="bg-brand-grey-900 dark:bg-brand-black border-t border-brand-grey-700/50 text-brand-white">
      <div className="section-container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="logo " className="w-8 rounded-lg" />
              <div>
                <span className="font-bold text-lg">Code Axis</span>
                <span className="block text-xs text-brand-grey-400 -mt-0.5">
                  Technologies
                </span>
              </div>
            </div>
            <p className="text-brand-grey-400 text-sm leading-relaxed">
              Empowering the next generation of tech professionals through
              industry-focused fellowship programs and career development.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {footerLinks.quick.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-brand-grey-400 hover:text-brand-white text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Internship Programs</h3>
            <ul className="space-y-2">
              {footerLinks.programs.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-brand-grey-400 hover:text-brand-white text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-brand-grey-400">
              <li>info@codeaxistechnologies.com</li>
              <li>+1 (555) 123-4567</li>
              <li>123 Innovation Drive, Tech City, TC 10001</li>
            </ul>
            <div className="flex gap-3 mt-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg border border-brand-grey-700 flex items-center justify-center text-brand-grey-400 hover:text-brand-white hover:border-brand-grey-400 transition-all text-xs font-medium"
                  aria-label={social.name}
                >
                  {social.name.charAt(0)}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-brand-grey-700/50">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <p className="text-brand-grey-400 text-sm">
              &copy; {new Date().getFullYear()} Code Axis Technologies. All
              rights reserved.
            </p>
            <form
              onSubmit={handleSubscribe}
              className="flex w-full max-w-md gap-2"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Subscribe to newsletter"
                className="flex-1 px-4 py-2 rounded-lg bg-brand-grey-700/50 border border-brand-grey-700 text-brand-white placeholder:text-brand-grey-400 text-sm focus:outline-none focus:ring-2 focus:ring-brand-grey-400"
                aria-label="Email for newsletter"
              />
              <button
                type="submit"
                className="btn-primary text-sm py-2 px-4 whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
    </footer>
  );
}
