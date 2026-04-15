import { useState } from "react";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";

function App() {
  const [movies, setMovies] = useState([
    {
      title: "Pirates of the Caribbean",
      description: "Pirates of the Caribbean is a popular Disney media franchise, primarily a swashbuckling film series centered on the eccentric Captain Jack Sparrow (Johnny Depp) and his adventures in the 18th-century Caribbean. It blends fantasy, comedy, and adventure, featuring cursed pirates, supernatural threats, and iconic ship battles. The series began with The Curse of the Black Pearl",
      posterURL: "https://disney.images.edge.bamgrid.com/ripcut-delivery/v2/variant/disney/bf51ebcf-ed41-40f2-b65d-a3cd5910adf7/compose?format=webp&width=2560",
      rating: 5,
    },
  ]);

  const [searchTitle, setSearchTitle] = useState("");
  const [searchRate, setSearchRate] = useState(0);

  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: 0,
  });

  const addMovie = () => {
    setMovies([...movies, newMovie]);
    setNewMovie({ title: "", description: "", posterURL: "", rating: 0 });
  };

  const filteredMovies = movies.filter(
    (m) =>
      m.title.toLowerCase().includes(searchTitle.toLowerCase()) &&
      m.rating >= searchRate
  );

  return (
    <div className="bg-gray-900 min-h-screen text-white p-6">
      <h1 className="text-4xl font-bold text-center mb-6">
         Movie App
      </h1>

      <Filter setSearchTitle={setSearchTitle} setSearchRate={setSearchRate} />

      {/* ADD MOVIE FORM */}
      <div className="bg-gray-800 p-4 rounded-lg mt-6">
        <h2 className="text-xl mb-3 font-semibold">Add Movie</h2>

        <div className="grid gap-2">
          <input
            className="p-2 rounded bg-gray-700"
            placeholder="Title"
            value={newMovie.title}
            onChange={(e) =>
              setNewMovie({ ...newMovie, title: e.target.value })
            }
          />

          <input
            className="p-2 rounded bg-gray-700"
            placeholder="Description"
            value={newMovie.description}
            onChange={(e) =>
              setNewMovie({ ...newMovie, description: e.target.value })
            }
          />

          <input
            className="p-2 rounded bg-gray-700"
            placeholder="Image URL"
            value={newMovie.posterURL}
            onChange={(e) =>
              setNewMovie({ ...newMovie, posterURL: e.target.value })
            }
          />

          <input
            type="number"
            className="p-2 rounded bg-gray-700"
            placeholder="Rating"
            value={newMovie.rating}
            onChange={(e) =>
              setNewMovie({ ...newMovie, rating: Number(e.target.value) })
            }
          />

          <button
            onClick={addMovie}
            className="bg-blue-600 hover:bg-blue-700 p-2 rounded"
          >
            Add Movie
          </button>
        </div>
      </div>

      {/* MOVIES */}
      <MovieList movies={filteredMovies} />
    </div>
  );
}

export default App;