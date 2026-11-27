
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import {
  Search,
  Play,
  Star,
  Film,
  Tv,
  Menu,
  X,
  ChevronRight,
  Sparkles,
} from "lucide-react";

import TMDBApi from "../../../core/tmdbApi";

type Movie = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
};

const imageUrl = (path: string | null, size = "w500") =>
  path ? `https://image.tmdb.org/t/p/${size}${path}` : null;

const navItems = [
  { label: "Accueil", path: "/" },
  { label: "Films", path: "/movies" },
  { label: "Séries", path: "/series" },
];

/* IMAGE AVEC ANIMATION MOVIA */
type MovieImageProps = {
  src: string | null;
  alt: string;
  className?: string;
  imageClassName?: string;
  loading?: "eager" | "lazy";
};

function MovieImage({
  src,
  alt,
  className = "",
  imageClassName = "",
  loading = "lazy",
}: MovieImageProps) {
  const [isLoading, setIsLoading] = useState(Boolean(src));
  const [hasError, setHasError] = useState(!src);

  useEffect(() => {
    setIsLoading(Boolean(src));
    setHasError(!src);
  }, [src]);

  return (
    <div className={`relative overflow-hidden bg-[#170e18] ${className}`}>
      {/* ÉCRAN DE CHARGEMENT MOVIA */}
      {(isLoading || hasError) && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-gradient-to-br from-[#211323] via-[#170e18] to-[#100910]">
          <div className="flex flex-col items-center">

            {/* Logo animé */}
            <div className="relative flex h-16 w-16 items-center justify-center">
              <div className="absolute inset-0 animate-ping rounded-full border border-pink-500/20" />

              <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-pink-500 border-r-pink-500/30" />

              <span className="relative text-2xl font-black tracking-tighter text-pink-500">
                movia<span className="text-white">.</span>
              </span>
            </div>

            <span className="mt-4 text-[10px] font-bold tracking-[0.3em] text-pink-400/80">
              {hasError ? "MOVIA" : "CHARGEMENT"}
            </span>

            {!hasError && (
              <div className="mt-3 h-[2px] w-12 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-1/2 animate-[loading_1.2s_ease-in-out_infinite] rounded-full bg-pink-500" />
              </div>
            )}
          </div>
        </div>
      )}

      {/* IMAGE */}
      {src && (
        <img
          src={src}
          alt={alt}
          loading={loading}
          onLoad={() => setIsLoading(false)}
          onError={() => {
            setIsLoading(false);
            setHasError(true);
          }}
          className={`relative z-0 h-full w-full transition-opacity duration-700 ${
            isLoading || hasError ? "opacity-0" : "opacity-100"
          } ${imageClassName}`}
        />
      )}
    </div>
  );
}

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  async function getMovies() {
    try {
      setLoading(true);
      setError("");

      const response = await TMDBApi({
        method: "GET",
        path: "/movie/popular",
        query: {
          language: "fr-FR",
          page: 1,
        },
      });

      setMovies(response.results ?? []);
    } catch (err) {
      console.error(err);
      setError("Impossible de récupérer les films.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getMovies();
  }, []);

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  const featuredMovie = movies[0];

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#100910] text-white">

      <main className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">

        {/* HERO */}
        {featuredMovie && !search && (
          <section className="relative mt-6 min-h-[500px] overflow-hidden rounded-[28px]  bg-[#211323] sm:mt-8 sm:min-h-[570px]">

            <MovieImage
              src={imageUrl(featuredMovie.backdrop_path, "original")}
              alt={featuredMovie.title}
              loading="eager"
              className="absolute inset-0 h-full w-full"
              imageClassName="object-cover"
            />

            <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#100910] via-[#100910]/85 to-transparent" />
            <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#100910] via-transparent to-transparent" />

            <div className="relative z-20 flex min-h-[500px] max-w-3xl flex-col justify-end p-6 sm:min-h-[570px] sm:p-12 lg:p-16">

              <div className="mb-5 flex w-fit items-center gap-2 rounded-full border border-pink-400/20 bg-pink-500/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-pink-300">
                <Sparkles size={14} />
                À découvrir sur Movia
              </div>

              <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-7xl">
                {featuredMovie.title}
              </h1>

              <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-gray-300">
                <span className="flex items-center gap-2 text-yellow-400">
                  <Star size={16} fill="currentColor" />
                  {featuredMovie.vote_average.toFixed(1)}/10
                </span>

                <span>{featuredMovie.release_date?.slice(0, 4)}</span>

                <span className="rounded-full bg-white/10 px-3 py-1">
                  Film populaire
                </span>
              </div>

              <p className="mt-6 line-clamp-3 max-w-xl text-sm leading-7 text-gray-300 sm:text-base">
                {featuredMovie.overview || "Découvrez ce film sur Movia."}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to={`/movies/${featuredMovie.id}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-pink-600 px-6 py-3.5 text-sm font-bold transition hover:bg-pink-500"
                >
                  <Play size={17} fill="currentColor" />
                  Découvrir le film
                </Link>

                <Link
                  to="/movies"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-6 py-3.5 text-sm font-semibold transition hover:bg-white/20"
                >
                  Tous les films
                  <ChevronRight size={17} />
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* DISCOVERY CATEGORIES */}
        <section className="py-14 sm:py-16">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-pink-400">
              Explore Movia
            </p>

            <h2 className="mt-2 text-3xl font-black sm:text-4xl">
              Que veux-tu regarder ?
            </h2>

            <p className="mt-3 text-sm text-gray-500">
              Explore notre univers cinématographique.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">

            <Link
              to="/movies"
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#40152f] to-[#1b1020] p-7 transition hover:-translate-y-1 hover:border-pink-500/40 sm:p-9"
            >
              <div className="absolute -right-8 -top-10 h-40 w-40 rounded-full bg-pink-500/20 blur-3xl transition group-hover:bg-pink-500/30" />

              <div className="relative">
                <Film size={32} className="text-pink-400" />

                <h3 className="mt-6 text-2xl font-black">
                  Les films
                </h3>

                <p className="mt-2 max-w-sm text-sm leading-6 text-gray-400">
                  Découvre les films populaires, les nouveautés et les grands classiques.
                </p>

                <span className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-pink-400">
                  Explorer les films
                  <ChevronRight size={17} className="transition group-hover:translate-x-1" />
                </span>
              </div>
            </Link>

            <Link
              to="/series"
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#29152f] to-[#15101e] p-7 transition hover:-translate-y-1 hover:border-pink-500/40 sm:p-9"
            >
              <div className="absolute -right-8 -top-10 h-40 w-40 rounded-full bg-purple-500/20 blur-3xl transition group-hover:bg-pink-500/20" />

              <div className="relative">
                <Tv size={32} className="text-pink-400" />

                <h3 className="mt-6 text-2xl font-black">
                  Les séries
                </h3>

                <p className="mt-2 max-w-sm text-sm leading-6 text-gray-400">
                  Plonge dans des histoires captivantes et découvre de nouveaux univers.
                </p>

                <span className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-pink-400">
                  Explorer les séries
                  <ChevronRight size={17} className="transition group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </div>
        </section>

        {/* POPULAR MOVIES */}
        <section id="films" className="scroll-mt-24 pb-16 sm:pb-20">

          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-pink-400">
                Le meilleur du cinéma
              </p>

              <h2 className="mt-2 text-3xl font-black sm:text-4xl">
                Films populaires<span className="text-pink-500">.</span>
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Les films qui attirent tous les regards.
              </p>
            </div>

            <Link
              to="/movies"
              className="flex items-center gap-2 text-sm font-bold text-pink-400 transition hover:text-pink-300"
            >
              Voir tous les films
              <ChevronRight size={17} />
            </Link>
          </div>

          {error && (
            <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">
              {error}
              <button
                onClick={getMovies}
                className="ml-3 underline"
              >
                Réessayer
              </button>
            </div>
          )}

          {loading ? (
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {Array.from({ length: 12 }).map((_, index) => (
                <div key={index} className="animate-pulse">
                  <div className="aspect-[2/3] rounded-2xl bg-white/[0.06]" />
                  <div className="mt-3 h-4 w-3/4 rounded bg-white/[0.06]" />
                  <div className="mt-2 h-3 w-1/2 rounded bg-white/[0.04]" />
                </div>
              ))}
            </div>
          ) : filteredMovies.length > 0 ? (
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-5 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {filteredMovies.slice(0, 12).map((movie) => (
                <Link
                  to={`/movies/${movie.id}`}
                  key={movie.id}
                  className="group min-w-0"
                >
                  <div className="relative aspect-[2/3] overflow-hidden rounded-2xl bg-[#241725]">

                    <MovieImage
                      src={imageUrl(movie.poster_path)}
                      alt={movie.title}
                      className="h-full w-full"
                      imageClassName="object-cover transition duration-500 group-hover:scale-110"
                    />

                    <div className="absolute right-2 top-2 z-20 flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-1.5 text-xs font-bold text-yellow-400 backdrop-blur">
                      <Star size={12} fill="currentColor" />
                      {movie.vote_average.toFixed(1)}
                    </div>

                    <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition group-hover:opacity-100" />
                  </div>

                  <h3 className="mt-3 line-clamp-1 text-sm font-bold transition group-hover:text-pink-400">
                    {movie.title}
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    {movie.release_date?.slice(0, 4) || "Date inconnue"}
                  </p>
                </Link>
              ))}
            </div>
          ) : !error ? (
            <div className="py-16 text-center">
              <Film size={35} className="mx-auto mb-4 text-pink-500" />
              <h3 className="text-xl font-bold">Aucun film trouvé</h3>
              <p className="mt-2 text-sm text-gray-500">
                Essaie avec un autre titre.
              </p>
            </div>
          ) : null}

          <div className="mt-10 flex justify-center">
            <Link
              to="/movies"
              className="inline-flex items-center gap-2 rounded-xl border border-pink-500/30 px-6 py-3 text-sm font-bold text-pink-400 transition hover:bg-pink-500/10"
            >
              Découvrir tout le catalogue
              <ChevronRight size={17} />
            </Link>
          </div>
        </section>

      </main>
    </div>
  );
}
