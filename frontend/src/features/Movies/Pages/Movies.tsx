
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Search, Star, Film, ChevronLeft, ChevronRight } from "lucide-react";
import TMDBApi from "../../../core/tmdbApi";
import MovieImage from "../../../components/MoviaImage";

type Movie = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
};

type MovieResponse = {
  results: Movie[];
  page: number;
  total_pages: number;
  total_results: number;
};

const imageUrl = (path: string | null) =>
  path ? `https://image.tmdb.org/t/p/w500${path}` : null;

export default function Movies() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function getMovies() {
      try {
        setLoading(true);
        setError("");

        const response: MovieResponse = await TMDBApi({
          method: "GET",
          path: search ? "/search/movie" : "/movie/popular",
          query: {
            language: "fr-FR",
            page,
            ...(search ? { query: search } : {}),
          },
        });

        if (!active) return;

        setMovies(response.results ?? []);
        setTotalPages(Math.min(response.total_pages || 1, 500));
      } catch (err) {
        console.error(err);
        if (active) setError("Impossible de charger les films.");
      } finally {
        if (active) setLoading(false);
      }
    }

    getMovies();

    return () => {
      active = false;
    };
  }, [page, search]);

  function handleSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPage(1);
    setSearch(searchInput.trim());
  }

  return (
    <main className="min-h-screen bg-[#100910] px-4 py-10 text-white sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1440px]">

        <div className="mb-10">
          <p className="mb-3 text-base font-bold  text-pink-400">
            L'univers du cinéma
          </p>

          <h1 className="text-4xl font-black sm:text-5xl">
            Explorer les <span className="text-pink-500">films.</span>
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-gray-400">
            Découvre les films populaires, les nouveautés et les œuvres les
            mieux notées.
          </p>
        </div>

        <form onSubmit={handleSearch} className="mb-10 flex max-w-xl gap-2">
          <div className="flex flex-1 items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 focus-within:border-pink-500/60">
            <Search size={19} className="text-pink-400" />

            <input
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Rechercher un film..."
              className="w-full bg-transparent py-3.5 text-sm outline-none placeholder:text-gray-500"
            />
          </div>

          <button
            type="submit"
            className="rounded-xl bg-pink-600 px-5 text-sm font-bold transition hover:bg-pink-500"
          >
            Rechercher
          </button>
        </form>

        <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold">
            {search ? `Résultats pour « ${search} »` : "Films populaires"}
          </h2>

          <span className="text-xs text-gray-500">
            {movies.length} films affichés
          </span>
        </div>

        {error && (
          <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-5 text-sm text-red-300">
            {error}
            <button
              onClick={() => setPage((current) => current)}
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
        ) : movies.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 sm:gap-x-5 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {movies.map((movie) => (
              <Link
                to={`/movies/${movie.id}`}
                key={movie.id}
                className="group min-w-0"
              >
                <div className="relative aspect-[2/3] overflow-hidden rounded-2xl bg-[#241725]">
                  {imageUrl(movie.poster_path) ? (
                    <MovieImage
                      src={imageUrl(movie.poster_path)!}
                      alt={movie.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <Film className="text-gray-500" size={35} />
                    </div>
                  )}

                  <div className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-1.5 text-xs font-bold text-yellow-400 backdrop-blur">
                    <Star size={12} fill="currentColor" />
                    {movie.vote_average.toFixed(1)}
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 transition group-hover:opacity-100" />
                </div>

                <h3 className="mt-3 line-clamp-1 text-sm font-bold transition group-hover:text-pink-400">
                  {movie.title}
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  {movie.release_date?.slice(0, 4) || "Année inconnue"}
                </p>
              </Link>
            ))}
          </div>
        ) : !error ? (
          <div className="py-20 text-center">
            <Film size={35} className="mx-auto mb-4 text-pink-500" />
            <h3 className="text-xl font-bold">Aucun film trouvé</h3>
            <p className="mt-2 text-sm text-gray-500">
              Essaie une autre recherche.
            </p>
          </div>
        ) : null}

        {!loading && movies.length > 0 && (
          <div className="mt-14 flex items-center justify-center gap-5">
            <button
              disabled={page <= 1}
              onClick={() => setPage((current) => current - 1)}
              className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm transition hover:border-pink-500 disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronLeft size={17} />
              Précédent
            </button>

            <span className="text-sm text-gray-400">
              Page {page} / {totalPages}
            </span>

            <button
              disabled={page >= totalPages}
              onClick={() => setPage((current) => current + 1)}
              className="flex items-center gap-2 rounded-xl bg-pink-600 px-4 py-3 text-sm font-semibold transition hover:bg-pink-500 disabled:cursor-not-allowed disabled:opacity-30"
            >
              Suivant
              <ChevronRight size={17} />
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
