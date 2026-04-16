import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.id}`}>
      <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg cursor-pointer hover:scale-105 transition">
        <img
          src={movie.posterURL}
          alt={movie.title}
          className="w-full h-60 object-cover"
        />

        <div className="p-3">
          <h3 className="text-xl font-bold">{movie.title}</h3>
          <p className="text-gray-300 text-sm">{movie.description}</p>
          <p className="text-yellow-400">⭐ {movie.rating}</p>
        </div>
      </div>
    </Link>
  );
}

export default MovieCard;