
import { NavLink } from "react-router";
import { Search, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Accueil", path: "/" },
    { name: "Films", path: "/movies" },
    { name: "Séries", path: "/series" },
  ];

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `transition-colors duration-200 ${
      isActive
        ? "text-white"
        : "text-white/55 hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#09090f]/85 backdrop-blur-2xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 lg:px-10">

        {/* Logo */}
        <NavLink to="/" className="group flex items-center">
          <span className="text-[27px] font-bold tracking-[-1.5px] text-pink-500">
            Movia
          </span>
        </NavLink>

        {/* Navigation desktop */}
        <nav className="hidden items-center gap-10 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={linkClass}
            >
              {({ isActive }) => (
                <span className="relative py-2 text-[14px] font-medium">
                  {link.name}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-5">
          <NavLink
            to="/movies"
            aria-label="Explorer les films"
            className="text-white/60 transition hover:text-pink-400"
          >
            <Search size={20} strokeWidth={1.8} />
          </NavLink>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white md:hidden"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>

      {/* Navigation mobile */}
      {menuOpen && (
        <nav className="border-t border-white/[0.06] bg-[#09090f] px-6 py-6 md:hidden">
          <div className="flex flex-col gap-6">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                onClick={() => setMenuOpen(false)}
                className={linkClass}
              >
                {link.name}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
