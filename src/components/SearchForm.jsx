
function SearchForm({ liveQuery, setLiveQuery, onSubmit }) {
  return (
    <form className="search-form" onSubmit={onSubmit}>
      <label htmlFor="movie-search">
        Search movies by title
      </label>
      <div className="search-controls">
        <input
         id="movie-search"
         type="text"
         value={liveQuery}
         onChange={(event) =>
          setLiveQuery(event.target.value)
        }
        placeholder="Try Interstellar..."
      />

      <button type="submit">Search</button>

     </div>
    </form>
  );
}
export default SearchForm;