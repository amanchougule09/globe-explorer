import "./CountryList.css";
import CountryCard from "../CountryCard/CountryCard";

function CountryList({ countries }) {
  return (
    <div className="country-list">
      {countries.map((country) => (
        <CountryCard
          key={country.cca3}
          country={country}
        />
      ))}
    </div>
  );
}

export default CountryList;