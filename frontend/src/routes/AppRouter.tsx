import { BrowserRouter, Route, Routes } from "react-router";

import AppLayout from "../layouts/AppLayout";

import Home from "../features/Home/Pages/Home";
import Movies from "../features/Movies/Pages/Movies";
import MovieDetails from "../features/Movies/Pages/MovieDetails";
import Series from "../features/Series/Pages/Series";
import SeriesDetails from "../features/Series/Pages/SeriesDetails";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Home />} />

          <Route path="/movies" element={<Movies />} />
          <Route path="/movies/:id" element={<MovieDetails />} />

          <Route path="/series" element={<Series />} />
          <Route path="/series/:id" element={<SeriesDetails />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}