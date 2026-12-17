
import { useState } from "react";

function AddButton(props: any) {
  return (
    <button
      onClick={props.onClick}
      style={{ background: "lavender", color: "black" }}
    >
      Add
    </button>
  );
}

function App() {
  const [movie, setMovie] = useState("");
  const [movies, setMovies] = useState<any[]>([]);
  const [rating, setRating] = useState(0);

  function addMovie() {
    if (movie.trim() === "") return;

    setMovies([...movies, {
      name: movie,
      rating: rating
    }]);

    setMovie("");
    setRating(0);
  }

  return (
    <div>
      <h1>My Movies</h1>

      <input
        type="text"
        placeholder="Enter Movie Name"
        value={movie}
        onChange={(e) => setMovie(e.target.value)}
      />

      <h3>Rate your movie:</h3>

      <button onClick={() => setRating(1)}>⭐</button>
      <button onClick={() => setRating(2)}>⭐⭐</button>
      <button onClick={() => setRating(3)}>⭐⭐⭐</button>
      <button onClick={() => setRating(4)}>⭐⭐⭐⭐</button>
      <button onClick={() => setRating(5)}>⭐⭐⭐⭐⭐</button>

      <p>Selected rating: {rating}/5</p>

      <AddButton onClick={addMovie} />

      <h2>My Movie List</h2>

      <ul>
        {movies.map((movie, index) => (
          <li key={index}>
            {movie.name} - {movie.rating} ⭐
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
