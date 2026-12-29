
function MovieCard({ movie }) {
  return (
    <article className="movie-card">
      {movie.poster_path && (
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={`${movie.title} poster`}
          className="movie-poster"
        />
      )}

      <h3>{movie.title}</h3>

      <p>
        Year: {movie.release_date
          ? movie.release_date.slice(0, 4)
          : "Unknown"}
      </p>

      <p>
        Rating: {movie.vote_average?.toFixed(1) ?? "Not rated"}/10
      </p>

      <p>{movie.overview}</p>
    </article>
  );
}

export default MovieCard;
