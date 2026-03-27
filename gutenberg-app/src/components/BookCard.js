function BookCard({ book }) {

  // Function to open book in browser
  const openBook = () => {
    const formats = book.formats;

    // Priority order (as per PDF)
    const url =
      formats["text/html"] ||
      formats["application/pdf"] ||
      formats["text/plain"];

    if (url) {
      window.open(url, "_blank");
    } else {
      alert("No viewable version available");
    }
  };

  return (
    <div className="book-card" onClick={openBook}>
  
      <img src={book.formats["image/jpeg"]} />
      <p className="title">{book.title}</p>
      <p className="author">
        {book.authors[0]?.name}
      </p>

    </div>
  );
}

export default BookCard;