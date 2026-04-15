function Filter({ setSearchTitle, setSearchRate }) {
  return (
    <div className="bg-gray-800 p-4 rounded-lg flex gap-4">
      <input
        className="p-2 rounded bg-gray-700 w-full"
        placeholder="Search by title"
        onChange={(e) => setSearchTitle(e.target.value)}
      />

      <input
        type="number"
        className="p-2 rounded bg-gray-700 w-40"
        placeholder="Min rating"
        onChange={(e) => setSearchRate(Number(e.target.value))}
      />
    </div>
  );
}

export default Filter;