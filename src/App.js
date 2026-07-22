import { useEffect, useState } from "react";
import "./App.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import CountryDetails from "./pages/CountryDetails/CountryDetails";

import Navbar from "./components/Navbar/Navbar";
import SearchBar from "./components/Searchbar/SearchBar";
import CountryList from "./components/CountryList/CountryList";
import Loader from "./components/Loader/Loader";
import ErrorMessage from "./components/ErrorMessage/ErrorMessage";
import Filter from "./components/Filter/Filter";

import { getAllCountries } from "./services/countryApi";

function App() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [region, setRegion] = useState("All");

  useEffect(() => {
    async function fetchCountries() {
      try {
        setLoading(true);

        const data = await getAllCountries();

        setCountries(data);

        setError("");
      } catch (err) {
        setError("Failed to load countries.");
      } finally {
        setLoading(false);
      }
    }

    fetchCountries();
  }, []);

  const filteredCountries = countries.filter((country) => {
    const matchSearch = country.name.common
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchRegion =
      region === "All" || country.region === region;

    return matchSearch && matchRegion;
  });

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Navbar />

              <SearchBar
                search={search}
                setSearch={setSearch}
              />

              <Filter
                region={region}
                setRegion={setRegion}
              />

              {loading && <Loader />}

              {error && <ErrorMessage message={error} />}

              {!loading && !error && filteredCountries.length === 0 && (
                <h2 style={{ textAlign: "center" }}>
                  No Country Found
                </h2>
              )}

              {!loading && !error && (
                <CountryList countries={filteredCountries} />
              )}
            </>
          }
        />

        <Route
          path="/country/:code"
          element={<CountryDetails />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;