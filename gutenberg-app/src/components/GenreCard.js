import { useNavigate } from "react-router-dom";
import arrow from "../assets/images/Next.svg";

function GenreCard({ name, icon }) {
  const navigate = useNavigate();

  // Function to handle click on card
  const handleClick = () => {
    // Navigate to Books page with selected genre
    navigate(`/books/${name}`);
  };

  return (
    <div className="genre-card" onClick={handleClick}>
      
      {/* LEFT SECTION: Icon + Genre Name */}
      <div className="left">
        <img src={icon} alt={name} />
        <span>{name}</span>
      </div>

      {/* RIGHT ARROW ICON */}
      <img src={arrow} className="arrow" alt="arrow" />
    </div>
  );
}

export default GenreCard;