import fetchApi from "./api";

type ApiParams = {
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  path: string;
  query?: Record<string, string | number | boolean>;
  body?: Record<string, unknown>;
};

export default function TMDBApi({
    method , 
    path,
    query,
    body,
}: ApiParams){

    const headers = {
        authorization: import.meta.env.VITE_TMDB_JETON
    }


    const base = "https://api.themoviedb.org/3"
    return fetchApi({
        method,
        path: base + path,
        query,
        body,
        headers
    })
}