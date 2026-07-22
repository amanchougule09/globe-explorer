import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getCountryByCode } from "../../services/countryApi";

import "./CountryDetails.css";

function CountryDetails() {
  const { code } = useParams();

  const [country, setCountry] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchCountry() {
      try {
        const data = await getCountryByCode(code);
        setCountry(data);
      } catch (err) {
        setError(err.message || "Failed to load country details.");
      }
    }

    fetchCountry();
  }, [code]);

  if (error) {
    return (
      <div style={{ padding: "30px" }}>
        <Link to="/">⬅ Back</Link>
        <h2>{error}</h2>
      </div>
    );
  }

  if (!country) {
    return <h2>Loading...</h2>;
  }

    return (
        <div className="details-page">
            <Link to="/" className="back-link">
            Back
            </Link>

            <div className="country-container">
                <div className="country-image">
                    <img
                        src={country.flags.png}
                        alt={country.name.common}
                    />
                </div>

                <div className="country-info">
                    <h1>{country.name.common}</h1>

                    <p><strong>Capital:</strong> {country.capital?.[0]}</p>

                    <p><strong>Region:</strong> {country.region}</p>

                    <p>
                        <strong>Population:</strong>{" "}
                        {country.population?.toLocaleString() || "N/A"}
                    </p>

                    <p>
                        <strong>Sub Region:</strong>{" "}
                        {country.subregion || "N/A"}
                    </p>

                    <p>
                        <strong>Time Zone:</strong>{" "}
                        {country.timezones?.join(", ") || "N/A"}
                    </p>
                </div>
            </div>
        </div>
    );
}
export default CountryDetails;