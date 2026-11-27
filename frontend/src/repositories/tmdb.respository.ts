
import TMDBApi from "../core/tmdbApi";

// Types
type Id = number | string;

type Query = Record<string, string | number | boolean>;

// ==========================================
// MOVIES
// ==========================================

export const movieRepository = {

  // Lists
  popular: (query?: Query) =>
    TMDBApi({
      method: "GET",
      path: "/movie/popular",
      query,
    }),

  topRated: (query?: Query) =>
    TMDBApi({
      method: "GET",
      path: "/movie/top_rated",
      query,
    }),

  nowPlaying: (query?: Query) =>
    TMDBApi({
      method: "GET",
      path: "/movie/now_playing",
      query,
    }),

  upcoming: (query?: Query) =>
    TMDBApi({
      method: "GET",
      path: "/movie/upcoming",
      query,
    }),

  latest: () =>
    TMDBApi({
      method: "GET",
      path: "/movie/latest",
    }),

  // Details
  details: (id: Id, query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/movie/${id}`,
      query,
    }),

  credits: (id: Id, query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/movie/${id}/credits`,
      query,
    }),

  images: (id: Id, query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/movie/${id}/images`,
      query,
    }),

  videos: (id: Id, query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/movie/${id}/videos`,
      query,
    }),

  recommendations: (id: Id, query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/movie/${id}/recommendations`,
      query,
    }),

  similar: (id: Id, query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/movie/${id}/similar`,
      query,
    }),

  reviews: (id: Id, query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/movie/${id}/reviews`,
      query,
    }),

  releaseDates: (id: Id, query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/movie/${id}/release_dates`,
      query,
    }),

  watchProviders: (id: Id, query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/movie/${id}/watch/providers`,
      query,
    }),

  externalIds: (id: Id, query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/movie/${id}/external_ids`,
      query,
    }),
};

// ==========================================
// TV SHOWS
// ==========================================

export const tvRepository = {

  // Lists
  popular: (query?: Query) =>
    TMDBApi({
      method: "GET",
      path: "/tv/popular",
      query,
    }),

  topRated: (query?: Query) =>
    TMDBApi({
      method: "GET",
      path: "/tv/top_rated",
      query,
    }),

  airingToday: (query?: Query) =>
    TMDBApi({
      method: "GET",
      path: "/tv/airing_today",
      query,
    }),

  onTheAir: (query?: Query) =>
    TMDBApi({
      method: "GET",
      path: "/tv/on_the_air",
      query,
    }),

  latest: () =>
    TMDBApi({
      method: "GET",
      path: "/tv/latest",
    }),

  // Details
  details: (id: Id, query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/tv/${id}`,
      query,
    }),

  aggregateCredits: (id: Id, query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/tv/${id}/aggregate_credits`,
      query,
    }),

  credits: (id: Id, query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/tv/${id}/credits`,
      query,
    }),

  images: (id: Id, query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/tv/${id}/images`,
      query,
    }),

  videos: (id: Id, query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/tv/${id}/videos`,
      query,
    }),

  recommendations: (id: Id, query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/tv/${id}/recommendations`,
      query,
    }),

  similar: (id: Id, query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/tv/${id}/similar`,
      query,
    }),

  reviews: (id: Id, query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/tv/${id}/reviews`,
      query,
    }),

  watchProviders: (id: Id, query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/tv/${id}/watch/providers`,
      query,
    }),

  externalIds: (id: Id, query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/tv/${id}/external_ids`,
      query,
    }),

  // Seasons
  season: (tvId: Id, seasonNumber: number, query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/tv/${tvId}/season/${seasonNumber}`,
      query,
    }),

  seasonCredits: (tvId: Id, seasonNumber: number, query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/tv/${tvId}/season/${seasonNumber}/credits`,
      query,
    }),

  seasonImages: (tvId: Id, seasonNumber: number, query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/tv/${tvId}/season/${seasonNumber}/images`,
      query,
    }),

  seasonVideos: (tvId: Id, seasonNumber: number, query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/tv/${tvId}/season/${seasonNumber}/videos`,
      query,
    }),

  // Episodes
  episode: (
    tvId: Id,
    seasonNumber: number,
    episodeNumber: number,
    query?: Query
  ) =>
    TMDBApi({
      method: "GET",
      path: `/tv/${tvId}/season/${seasonNumber}/episode/${episodeNumber}`,
      query,
    }),

  episodeCredits: (
    tvId: Id,
    seasonNumber: number,
    episodeNumber: number,
    query?: Query
  ) =>
    TMDBApi({
      method: "GET",
      path: `/tv/${tvId}/season/${seasonNumber}/episode/${episodeNumber}/credits`,
      query,
    }),

  episodeImages: (
    tvId: Id,
    seasonNumber: number,
    episodeNumber: number,
    query?: Query
  ) =>
    TMDBApi({
      method: "GET",
      path: `/tv/${tvId}/season/${seasonNumber}/episode/${episodeNumber}/images`,
      query,
    }),

  episodeVideos: (
    tvId: Id,
    seasonNumber: number,
    episodeNumber: number,
    query?: Query
  ) =>
    TMDBApi({
      method: "GET",
      path: `/tv/${tvId}/season/${seasonNumber}/episode/${episodeNumber}/videos`,
      query,
    }),
};

// ==========================================
// SEARCH
// ==========================================

export const searchRepository = {

  movie: (query: Query) =>
    TMDBApi({
      method: "GET",
      path: "/search/movie",
      query,
    }),

  tv: (query: Query) =>
    TMDBApi({
      method: "GET",
      path: "/search/tv",
      query,
    }),

  person: (query: Query) =>
    TMDBApi({
      method: "GET",
      path: "/search/person",
      query,
    }),

  multi: (query: Query) =>
    TMDBApi({
      method: "GET",
      path: "/search/multi",
      query,
    }),

  collection: (query: Query) =>
    TMDBApi({
      method: "GET",
      path: "/search/collection",
      query,
    }),

  company: (query: Query) =>
    TMDBApi({
      method: "GET",
      path: "/search/company",
      query,
    }),

  keyword: (query: Query) =>
    TMDBApi({
      method: "GET",
      path: "/search/keyword",
      query,
    }),
};

// ==========================================
// TRENDING
// ==========================================

export const trendingRepository = {

  all: (timeWindow: "day" | "week", query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/trending/all/${timeWindow}`,
      query,
    }),

  movies: (timeWindow: "day" | "week", query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/trending/movie/${timeWindow}`,
      query,
    }),

  tv: (timeWindow: "day" | "week", query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/trending/tv/${timeWindow}`,
      query,
    }),

  people: (timeWindow: "day" | "week", query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/trending/person/${timeWindow}`,
      query,
    }),
};

// ==========================================
// DISCOVER
// ==========================================

export const discoverRepository = {

  movies: (query?: Query) =>
    TMDBApi({
      method: "GET",
      path: "/discover/movie",
      query,
    }),

  tv: (query?: Query) =>
    TMDBApi({
      method: "GET",
      path: "/discover/tv",
      query,
    }),
};

// ==========================================
// GENRES
// ==========================================

export const genreRepository = {

  movies: (query?: Query) =>
    TMDBApi({
      method: "GET",
      path: "/genre/movie/list",
      query,
    }),

  tv: (query?: Query) =>
    TMDBApi({
      method: "GET",
      path: "/genre/tv/list",
      query,
    }),
};

// ==========================================
// PEOPLE
// ==========================================

export const peopleRepository = {

  popular: (query?: Query) =>
    TMDBApi({
      method: "GET",
      path: "/person/popular",
      query,
    }),

  details: (id: Id, query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/person/${id}`,
      query,
    }),

  movieCredits: (id: Id, query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/person/${id}/movie_credits`,
      query,
    }),

  tvCredits: (id: Id, query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/person/${id}/tv_credits`,
      query,
    }),

  combinedCredits: (id: Id, query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/person/${id}/combined_credits`,
      query,
    }),

  images: (id: Id, query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/person/${id}/images`,
      query,
    }),

  externalIds: (id: Id, query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/person/${id}/external_ids`,
      query,
    }),
};

// ==========================================
// COLLECTIONS
// ==========================================

export const collectionRepository = {

  details: (id: Id, query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/collection/${id}`,
      query,
    }),

  images: (id: Id, query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/collection/${id}/images`,
      query,
    }),

  translations: (id: Id, query?: Query) =>
    TMDBApi({
      method: "GET",
      path: `/collection/${id}/translations`,
      query,
    }),
};

// ==========================================
// CONFIGURATION
// ==========================================

export const configurationRepository = {

  details: () =>
    TMDBApi({
      method: "GET",
      path: "/configuration",
    }),

  countries: (query?: Query) =>
    TMDBApi({
      method: "GET",
      path: "/configuration/countries",
      query,
    }),

  languages: () =>
    TMDBApi({
      method: "GET",
      path: "/configuration/languages",
    }),

  jobs: () =>
    TMDBApi({
      method: "GET",
      path: "/configuration/jobs",
    }),

  primaryTranslations: () =>
    TMDBApi({
      method: "GET",
      path: "/configuration/primary_translations",
    }),

  timezones: () =>
    TMDBApi({
      method: "GET",
      path: "/configuration/timezones",
    }),
};

// ==========================================
// FIND BY EXTERNAL ID
// ==========================================

export const findRepository = {

  byExternalId: (externalId: string, query: Query) =>
    TMDBApi({
      method: "GET",
      path: `/find/${externalId}`,
      query,
    }),
};
