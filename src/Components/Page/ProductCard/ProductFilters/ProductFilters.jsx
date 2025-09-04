import React from "react";

const ProductFilters = ({ filters, setFilters }) => {
  const CATEGORIES = [
    { id: 1, name: "Electronics" },
    { id: 2, name: "Fashion" },
    { id: 3, name: "Home & Garden" },
    { id: 4, name: "Sports & Fitness" },
  ];

  const updateFilters = (newFilters) => {
    setFilters({ ...filters, ...newFilters });
  };

  const clearFilters = () => {
    setFilters({
      search: "",
      category: "All Categories",
      priceRange: [0, 500],
      inStockOnly: false,
      sortBy: "name",
    });
  };

  const hasActiveFilters =
    filters.search ||
    filters.category !== "All Categories" ||
    filters.inStockOnly ||
    filters.priceRange[0] > 0 ||
    filters.priceRange[1] < 500;

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 space-y-6 border border-gray-200">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-800">Filters</h2>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-red-500 hover:underline transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Search */}
      <div>
        <label className="block text-sm font-medium mb-2 text-gray-600">
          Search
        </label>
        <input
          type="text"
          placeholder="Search products..."
          value={filters.search}
          onChange={(e) => updateFilters({ search: e.target.value })}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
        />
      </div>

      {/* Category */}
      <div>
        <label className="block text-sm font-medium mb-2 text-gray-600">
          Category
        </label>
        <select
          value={filters.category}
          onChange={(e) => updateFilters({ category: e.target.value })}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
        >
          <option value="All Categories">All Categories</option>
          {CATEGORIES.map((cat) => (
            <option key={cat.id} value={cat.name}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {/* Price Range */}
      <div>
        <label className="block text-sm font-medium mb-2 text-gray-600">
          Price: ${filters.priceRange[0]} - ${filters.priceRange[1]}
        </label>
        <input
          type="range"
          min={0}
          max={500}
          step={10}
          value={filters.priceRange[1]}
          onChange={(e) =>
            updateFilters({ priceRange: [0, Number(e.target.value)] })
          }
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-500"
        />
      </div>

      {/* In Stock */}
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={filters.inStockOnly}
          onChange={(e) => updateFilters({ inStockOnly: e.target.checked })}
          className="accent-blue-500 w-4 h-4"
        />
        <span className="text-gray-700 text-sm font-medium">In Stock Only</span>
      </div>

      {/* Active Filter Badges */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2 mt-2">
          {filters.search && (
            <span
              onClick={() => updateFilters({ search: "" })}
              className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm cursor-pointer hover:bg-blue-200 transition"
            >
              Search: {filters.search} ✕
            </span>
          )}
          {filters.category !== "All Categories" && (
            <span
              onClick={() => updateFilters({ category: "All Categories" })}
              className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm cursor-pointer hover:bg-green-200 transition"
            >
              {filters.category} ✕
            </span>
          )}
          {filters.inStockOnly && (
            <span
              onClick={() => updateFilters({ inStockOnly: false })}
              className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm cursor-pointer hover:bg-red-200 transition"
            >
              In Stock Only ✕
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default ProductFilters;
