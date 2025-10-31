import React, { useEffect, useState } from "react";

function App() {
  const [companies, setCompanies] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [industry, setIndustry] = useState("");
  const [sort, setSort] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const perPage = 9;

  useEffect(() => {
    setLoading(true);
    fetch("/companies.json")
      .then((res) => res.json())
      .then((data) => {
        setCompanies(data);
        setFiltered(data);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let result = [...companies];

    if (search) {
      result = result.filter((c) =>
        c.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (location) result = result.filter((c) => c.location === location);
    if (industry) result = result.filter((c) => c.industry === industry);

    if (sort === "asc") result.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "desc") result.sort((a, b) => b.name.localeCompare(a.name));

    setFiltered(result);
    setPage(1);
  }, [search, location, industry, sort, companies]);

  const locations = [...new Set(companies.map((c) => c.location))];
  const industries = [...new Set(companies.map((c) => c.industry))];

  const startIndex = (page - 1) * perPage;
  const paginated = filtered.slice(startIndex, startIndex + perPage);
  const totalPages = Math.ceil(filtered.length / perPage);

  return (
    <div className="min-h-screen bg-red-50 p-6">
      <h1 className="text-3xl font-bold text-center mb-5 text-blue-600">
        Company Directory
      </h1>

      {/* Filters Section */}
      <div className="flex flex-wrap justify-center gap-4 mb-5">
        <input
          type="text"
          placeholder="Search by company name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 w-64 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <select
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 shadow-sm focus:ring-2 focus:ring-blue-400"
        >
          <option value="">All Locations</option>
          {locations.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>

        <select
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 shadow-sm focus:ring-2 focus:ring-blue-400"
        >
          <option value="">All Industries</option>
          {industries.map((ind) => (
            <option key={ind} value={ind}>
              {ind}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 shadow-sm focus:ring-2 focus:ring-blue-400"
        >
          <option value="">Sort</option>
          <option value="asc">A–Z</option>
          <option value="desc">Z–A</option>
        </select>

        <button
          onClick={() => {
            setSearch("");
            setLocation("");
            setIndustry("");
            setSort("");
          }}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Clear Filters
        </button>
      </div>

      {loading ? (
        <p className="text-center text-gray-600">Loading...</p>
      ) : (
        <>
          <p className="text-gray-600 text-center mb-4">
            Showing {filtered.length} results.
          </p>

          {/* Company Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginated.map((c) => (
              <div
                key={c.id}
                className="bg-white shadow-md rounded-xl p-5 hover:shadow-lg transition"
              >
                <h2 className="text-xl font-semibold text-blue-600 mb-2">
                  {c.name}
                </h2>
                <p className="text-gray-700 mb-1">
                  📍 <span className="font-medium">{c.location}</span>
                </p>
                <p className="text-gray-700">
                  🏢 <span className="font-medium">{c.industry}</span>
                </p>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center items-center gap-3 mt-6">
            <button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              className="px-3 py-1 bg-blue-500 text-white rounded-lg disabled:bg-gray-300"
            >
              ⏮ Prev
            </button>

            <span className="text-gray-700">
              Page {page} of {totalPages}
            </span>

            <button
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
              className="px-3 py-1 bg-blue-500 text-white rounded-lg disabled:bg-gray-300"
            >
              Next ⏭
            </button>
          </div>

         
        </>
      )}
    </div>
  );
}

export default App
