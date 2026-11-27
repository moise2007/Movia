
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import {
  ArrowLeft,
  Star,
  CalendarDays,
  Tv,
  Play,
  Film,
} from "lucide-react";

import TMDBApi from "../../../core/tmdbApi";
import MovieImage from "../../../components/MoviaImage";

type CastMember = {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
};

type Video = {
  key: string;
  name: string;
  site: string;
  type: string;
};

type Season = {
  id: number;
  name: string;
  season_number: number;
  episode_count: number;
  poster_path: string | null;
  air_date: string | null;
};

type Serie = {
  id: number;
  name: string;
  original_name: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  first_air_date: string;
  last_air_date: string;
  vote_average: number;
  number_of_seasons: number;
  number_of_episodes: number;
  status: string;
  genres: { id: number; name: string }[];
  seasons: Season[];
  credits?: {
    cast: CastMember[];
  };
  videos?: {
    results: Video[];
  };
};

const imageUrl = (path: string | null, size = "w500") =>
  path ? `https://image.tmdb.org/t/p/${size}${path}` : null;

export default function SeriesDetails() {
  const { id } = useParams();

  const [serie, setSerie] = useState<Serie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function getSerie() {
      try {
        setLoading(true);
        setError("");

        const response: Serie = await TMDBApi({
          method: "GET",
          path: `/tv/${id}`,
          query: {
            language: "fr-FR",
            append_to_response: "credits,videos",
          },
        });

        if (active) setSerie(response);
      } catch (err) {
        console.error(err);
        if (active) setError("Impossible de récupérer les informations de la série.");
      } finally {
        if (active) setLoading(false);
      }
    }

    if (id) getSerie();

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#100910] text-white">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-pink-500/20 border-t-pink-500" />
          <p className="mt-4 text-sm text-gray-400">Chargement de la série...</p>
        </div>
      </main>
    );
  }

  if (error || !serie) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#100910] px-5 text-center text-white">
        <Tv size={45} className="mb-5 text-pink-500" />
        <h1 className="text-2xl font-bold">Série introuvable</h1>
        <p className="mt-2 text-sm text-gray-400">
          {error || "Cette série n'existe pas ou n'est plus disponible."}
        </p>
        <Link to="/series" className="mt-6 rounded-xl bg-pink-600 px-5 py-3 text-sm font-bold">
          Retour aux séries
        </Link>
      </main>
    );
  }

  const trailer = serie.videos?.results?.find(
    (video) => video.site === "YouTube" && video.type === "Trailer"
  );

  const cast = serie.credits?.cast?.slice(0, 10) ?? [];

  const seasons = serie.seasons?.filter(
    (season) => season.season_number > 0
  ) ?? [];

  return (
    <main className="min-h-screen bg-[#100910] text-white">

      {/* BACKDROP */}
      <section className="relative min-h-[560px] overflow-hidden sm:min-h-[650px]">
        {serie.backdrop_path && (
          <img
            src={imageUrl(serie.backdrop_path, "original") ?? ""}
            alt={serie.name}
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-r from-[#100910] via-[#100910]/85 to-[#100910]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#100910] via-transparent to-transparent" />

        <div className="relative mx-auto flex min-h-[560px] max-w-[1440px] flex-col justify-end px-5 py-12 sm:min-h-[650px] sm:px-10 lg:flex-row lg:items-end lg:gap-14 lg:py-20">

          <div className="mb-8 w-48 shrink-0 sm:w-56 lg:mb-0">
            {serie.poster_path && (
              <img
                src={imageUrl(serie.poster_path) ?? ""}
                alt={serie.name}
                className="w-full rounded-2xl border border-white/15 shadow-2xl shadow-black/50"
              />
            )}
          </div>

          <div className="max-w-3xl">
            <Link
              to="/series"
              className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-pink-300 transition hover:text-white"
            >
              <ArrowLeft size={17} />
              Retour aux séries
            </Link>

            <div className="mb-4 flex flex-wrap gap-2">
              {serie.genres?.map((genre) => (
                <span
                  key={genre.id}
                  className="rounded-full border border-pink-400/20 bg-pink-500/10 px-3 py-1.5 text-xs font-semibold text-pink-300"
                >
                  {genre.name}
                </span>
              ))}
            </div>

            <h1 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              {serie.name}
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-gray-300">
              <span className="flex items-center gap-2 text-yellow-400">
                <Star size={17} fill="currentColor" />
                {serie.vote_average.toFixed(1)}/10
              </span>

              <span className="flex items-center gap-2">
                <CalendarDays size={16} className="text-pink-400" />
                {serie.first_air_date?.slice(0, 4) || "Année inconnue"}
              </span>

              <span className="flex items-center gap-2">
                <Tv size={16} className="text-pink-400" />
                {serie.number_of_seasons} saisons
              </span>

              <span className="text-gray-400">
                {serie.number_of_episodes} épisodes
              </span>
            </div>

            <div className="mt-5">
              <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-xs text-gray-300">
                {serie.status}
              </span>
            </div>

            <h2 className="mt-8 text-lg font-bold">Synopsis</h2>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-300 sm:text-base">
              {serie.overview || "Aucun synopsis disponible pour cette série."}
            </p>

            {trailer && (
              <a
                href={`https://www.youtube.com/watch?v=${trailer.key}`}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-3 rounded-xl bg-pink-600 px-6 py-3.5 text-sm font-bold transition hover:bg-pink-500"
              >
                <Play size={17} fill="currentColor" />
                Voir la bande-annonce
              </a>
            )}
          </div>
        </div>
      </section>

      {/* SEASONS */}
      <section className="mx-auto max-w-[1440px] px-5 py-14 sm:px-10">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-pink-400">
            Parcours de la série
          </p>
          <h2 className="mt-2 text-3xl font-black">Les saisons</h2>
        </div>

        {seasons.length > 0 ? (
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {seasons.map((season) => (
              <article key={season.id} className="min-w-0">
                <div className="aspect-[2/3] overflow-hidden rounded-2xl bg-[#241725]">
                  {season.poster_path ? (
                    <MovieImage
                      src={imageUrl(season.poster_path) ?? ""}
                      alt={season.name}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <Tv size={35} className="text-gray-500" />
                    </div>
                  )}
                </div>

                <h3 className="mt-3 line-clamp-1 text-sm font-bold">
                  {season.name}
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  {season.episode_count} épisodes
                </p>

                <p className="mt-1 text-xs text-gray-600">
                  {season.air_date?.slice(0, 4) || "Date inconnue"}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-500">
            Aucune information sur les saisons.
          </p>
        )}
      </section>

      {/* CAST */}
      <section className="mx-auto max-w-[1440px] px-5 pb-16 sm:px-10">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-pink-400">
            Distribution
          </p>
          <h2 className="mt-2 text-3xl font-black">Acteurs principaux</h2>
        </div>

        {cast.length > 0 ? (
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {cast.map((actor) => (
              <article key={actor.id} className="min-w-0">
                <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-[#241725]">
                  {actor.profile_path ? (
                    <MovieImage
                      src={`https://image.tmdb.org/t/p/w300${actor.profile_path}`}
                      alt={actor.name}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-gray-500">
                      <Film size={30} />
                    </div>
                  )}
                </div>

                <h3 className="mt-3 truncate text-sm font-bold">{actor.name}</h3>
                <p className="mt-1 truncate text-xs text-gray-500">
                  {actor.character}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-500">
            Aucune information sur la distribution.
          </p>
        )}
      </section>
    </main>
  );
}
