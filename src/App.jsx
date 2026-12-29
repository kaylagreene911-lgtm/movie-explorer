
import { useState, useEffect } from "react";
import { searchMovies } from "./services/movieApi";
import SearchForm from "./components/SearchForm";
import MovieList from "./components/MovieList";
import "./App.css";

function App() {
  const [liveQuery, setLiveQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setSubmittedQuery(liveQuery.trim());
  }

  useEffect(() => {
    if (!submittedQuery) {
      setResults([]);
      setLoading(false);
      setError("");
      return;
    }

    async function fetchMovies() {
      try {
        setLoading(true);
        setError("");

        const movies = await searchMovies(submittedQuery);

        setResults(movies);
      } catch (err) {
        setError(err.message);
        setResults([]);
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();
  }, [submittedQuery]);

  return (
    <main className="app">
      <header className="app-header">
        <p className="eyebrow">YOUR PERSONAL CINEMA GUIDE</p>
        <h1>CineScope</h1>
        <p>Discover your next favorite movie.</p>
      </header>

      <SearchForm
        liveQuery={liveQuery}
        setLiveQuery={setLiveQuery}
        onSubmit={handleSubmit}
      />

      {loading && <p>Searching for movies...</p>}

      {error && <p>Error: {error}</p>}

      {!loading && !error && submittedQuery && results.length === 0 && (
        <p>No movies found.</p>
      )}

      {!loading && !error && results.length > 0 && (
        <MovieList movies={results} />
      )}
    </main>
  );
}

export default App;
