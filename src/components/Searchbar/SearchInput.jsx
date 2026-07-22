import "./SearchBar.css";

function SearchInput({ search, setSearch }) {
  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search country..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
    </div>
  );
}

export default SearchInput;
