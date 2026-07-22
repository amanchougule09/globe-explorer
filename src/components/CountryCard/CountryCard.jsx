import "./CountryCard.css";
import { Link } from "react-router-dom";

function CountryCard({ country }) {

  return (
    <div className="card">

      <img
        src={country.flags.png}
        alt={country.name.common}
      />

      <h3>{country.name.common}</h3>

      <p>
        <strong>Capital:</strong>{" "}
        {country.capital?.[0] || "N/A"}
      </p>

      <p>
        <strong>Population:</strong>{" "}
        {country.population?.toLocaleString() || "N/A"}
      </p>

      <p>
        <strong>Region:</strong>{" "}
        {country.region}
      </p>

      <Link to={`/country/${country.cca3}`}>
        <button>View Details</button>
      </Link>

    </div>
  );
}

export default CountryCard;