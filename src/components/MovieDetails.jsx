import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    // Simulate fetching movie details
    const fetchMovieDetails = async () => {
      const mockMovie = {
        id,
        title: "القبطان جاك سبارو",
        description: "مغامرة و أكشن.",
        rating: 8.5,
        releaseDate: "2003-12-15",
      };
      setMovie(mockMovie);
    };

    fetchMovieDetails();
  }, [id]);

  if (!movie) {
    return <div className="text-center text-gray-500">Loading...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-md rounded-lg">
      <h1 className="text-3xl font-bold mb-4">{movie.title}</h1>
      <p className="text-gray-700 mb-2">{movie.description}</p>
      <p className="text-gray-500 mb-2">Rating: {movie.rating}/10</p>
      <p className="text-gray-500 mb-4">Release Date: {movie.releaseDate}</p>
      <button
        onClick={() => navigate("/")}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Back to Movies
      </button>
    </div>
  );
}

export default MovieDetails;