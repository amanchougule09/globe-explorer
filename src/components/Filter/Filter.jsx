import "./Filter.css";

function Filter({ region, setRegion }) {
  return (
    <div className="filter-container">
      <select
        value={region}
        onChange={(e) => setRegion(e.target.value)}
      >
        <option value="All">All Regions</option>
        <option value="Africa">Africa</option>
        <option value="Americas">Americas</option>
        <option value="Asia">Asia</option>
        <option value="Europe">Europe</option>
        <option value="Oceania">Oceania</option>
      </select>
    </div>
  );
}

export default Filter;