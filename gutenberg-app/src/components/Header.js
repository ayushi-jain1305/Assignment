import { useNavigate } from "react-router-dom";
import backIcon from "../assets/images/Back.svg";

function Header({ title, showBack }) {
  const navigate = useNavigate();

  return (
    <div className="header">
      {showBack && (
        <img
          src={backIcon}
          alt="back"
          className="back-btn"
          onClick={() => navigate(-1)}
        />
      )}

      <h2 className="header-title">{title}</h2>
    </div>
  );
}

export default Header;