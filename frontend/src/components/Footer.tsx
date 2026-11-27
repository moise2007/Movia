
import { Link } from "react-router";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#09090f] font-sans">
      <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">

          {/* Logo et description */}
          <div>
            <Link to="/" className="mb-4 inline-flex items-center">
              <img
                src="/logo.png"
                alt="Movia"
                className="h-10 w-auto object-contain"
              />
            </Link>

            <p className="max-w-sm text-sm leading-7 text-gray-400">
              Découvrez les meilleurs films et séries.
              Explorez, recherchez et trouvez votre prochain
              coup de cœur cinématographique.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-4 font-bold text-white">Navigation</h3>

            <div className="flex flex-col gap-3 text-sm text-gray-400">
              <Link to="/" className="transition hover:text-pink-400">
                Accueil
              </Link>

              <Link to="/movies" className="transition hover:text-pink-400">
                Films
              </Link>

              <Link to="/series" className="transition hover:text-pink-400">
                Séries
              </Link>
            </div>
          </div>

          {/* À propos */}
          <div>
            <h3 className="mb-4 font-bold text-white">À propos</h3>

            <p className="text-sm leading-7 text-gray-400">
              Movia est une plateforme de découverte
              cinématographique propulsée par TMDB.
            </p>

            <a
              href="https://www.themoviedb.org/"
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block text-sm text-pink-400 transition hover:text-pink-300"
            >
              Découvrir TMDB
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs text-gray-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Movia. Tous droits réservés.</p>

          <p>Les données cinématographiques sont fournies par TMDB.</p>
        </div>

      </div>
    </footer>
  );
}
