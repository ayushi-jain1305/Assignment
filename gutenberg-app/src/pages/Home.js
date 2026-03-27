import GenreCard from "../components/GenreCard";
import pattern from "../assets/images/Pattern.svg";

// Genre icons
import fiction from "../assets/images/Fiction.svg";
import drama from "../assets/images/Drama.svg";
import humour from "../assets/images/Humour.svg";
import politics from "../assets/images/Politics.svg";
import philosophy from "../assets/images/Philosophy.svg";
import history from "../assets/images/History.svg";
import adventure from "../assets/images/Adventure.svg";

// List of genres (name + icon)
// This makes UI dynamic and reusable
const genres = [
  { name: "Fiction", icon: fiction },
  { name: "Philosophy", icon: philosophy },
  { name: "Drama", icon: drama },
  { name: "History", icon: history },
  { name: "Humour", icon: humour },
  { name: "Adventure", icon: adventure },
  { name: "Politics", icon: politics },
];

function Home() {
  return (
    <div className="home">
      
      {/* This section contains background pattern, title and description */}
      <div className="hero">
        <div>
            <img src={pattern} className="pattern" alt="background" />
            <h1>Gutenberg Project</h1>
            <p>
            A social cataloging website that allows you to freely
            search its database of books, annotations, and reviews.
            </p>
        </div>
      </div>

      {/* ================= GENRE LIST ================= */}
      {/* Grid layout showing all genres */}
      <div className="genre-grid">

        {/* Loop through genres and render cards */}
        {genres.map((genre) => (
          <GenreCard 
            key={genre.name}   // Unique key for React list
            name={genre.name}  // Genre name
            icon={genre.icon}  // Icon image
          />
        ))}

      </div>
    </div>
  );
}

export default Home;