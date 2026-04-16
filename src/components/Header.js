import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="bg-gray-800 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          <Link to="/"> Movie App</Link>
        </h1>
        <nav>
          <Link
            to="/"
            className="px-4 py-2 rounded hover:bg-gray-700 transition"
          >
            Home
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;