import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import BookCard from "../components/BookCard";

import backIcon from "../assets/images/Back.svg";
import searchIcon from "../assets/images/Search.svg";
import cancelIcon from "../assets/images/Cancel.svg";

function Books() {
  const { genre } = useParams();
  const navigate = useNavigate();

  // ================= STATE =================
  const [books, setBooks] = useState([]);
  const [nextUrl, setNextUrl] = useState(null);
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(false); // main loader
  const [loadingMore, setLoadingMore] = useState(false); // scroll loader

  // ================= LOAD BOOKS =================
  const loadBooks = async () => {
    try {
      setLoading(true); // start loader

      let url = `https://gutendex.com/books?topic=${genre.toLowerCase()}`;

      // add search if exists
      if (search.trim()) {
        url += `&search=${search}`;
      }

      const res = await fetch(url);
      const data = await res.json();

      setBooks(data.results);
      setNextUrl(data.next);
    } catch (err) {
      console.error("Error:", err);
    } finally {
      setLoading(false); // stop loader
    }
  };

  // Reload when genre/search changes
  useEffect(() => {
    loadBooks();
  }, [genre, search]);

  // ================= INFINITE SCROLL =================
  useEffect(() => {
    const handleScroll = async () => {
      if (!nextUrl || loadingMore) return;

      if (
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 50
      ) {
        try {
          setLoadingMore(true);

          const res = await fetch(nextUrl);
          const data = await res.json();

          setBooks((prev) => [...prev, ...data.results]);
          setNextUrl(data.next);
        } catch (err) {
          console.error("Scroll error:", err);
        } finally {
          setLoadingMore(false);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, [nextUrl, loadingMore]);

  // ================= CLEAR SEARCH =================
  const clearSearch = () => {
    setSearch("");
  };

  return (
    <div className="books-page">

      {/* ================= HEADER ================= */}
      <div className="books-header">
        <img
          src={backIcon}
          className="back"
          alt="back"
          onClick={() => navigate(-1)}
        />
        <h2>{genre}</h2>
      </div>

      {/* ================= SEARCH ================= */}
      <div className="search-bar">
        <img src={searchIcon} alt="search" />

        <input
          value={search}
          placeholder="Search"
          onChange={(e) => setSearch(e.target.value)}
        />

        {search && (
          <img
            src={cancelIcon}
            alt="clear"
            onClick={clearSearch}
          />
        )}
      </div>

      {/* ================= MAIN LOADER ================= */}
      {loading ? (
        <div className="loader">Loading books...</div>
      ) : (
        <>
          {/* ================= BOOK GRID ================= */}
          <div className="books-grid">
            {books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>

          {/* ================= SCROLL LOADER ================= */}
          {loadingMore && (
            <div className="loader">Loading more...</div>
          )}
        </>
      )}
    </div>
  );
}

export default Books;