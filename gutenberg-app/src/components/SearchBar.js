import searchIcon from "../assets/images/Search.svg";

function SearchBar({ setSearch }) {
  return (
    <div className="search">
      <img src={searchIcon} alt="search" />
      <input
        placeholder="Search"
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;