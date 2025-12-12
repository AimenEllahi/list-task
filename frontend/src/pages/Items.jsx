import React, { useEffect, useState } from 'react';
import { useData } from '../state/DataContext';
import { Link } from 'react-router-dom';

function Items() {
  const { 
    items, 
    total, 
    currentPage, 
    searchQuery, 
    limit,
    setSearchQuery,
    setCurrentPage,
    fetchItems 
  } = useData();

  const [localSearch, setLocalSearch] = useState(searchQuery);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let active = true;
    setIsLoading(true);

    fetchItems(() => active, currentPage, searchQuery)
      .then(() => {
        if (active) setIsLoading(false);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          console.error(err);
          if (active) setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [fetchItems, currentPage, searchQuery]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchQuery(localSearch);
    setCurrentPage(1); // Reset to first page on new search
  };

  const totalPages = Math.ceil(total / limit);

  if (isLoading && !items.length) {
    return (
      <div className="flex items-center justify-center min-h-[400px] animate-pulse">
        <div className="text-center">
          <div className="inline-block w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-gray-500 text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-8 animate-fadeIn">
      {/* Search Input */}
      <form onSubmit={handleSearch} className="mb-8">
        <div className="flex gap-3">
          <input
            type="text"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Search items..."
            className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm hover:shadow-md focus:shadow-lg"
          />
          <button 
            type="submit"
            className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 font-medium shadow-md hover:shadow-lg transform hover:scale-105 active:scale-95"
          >
            Search
          </button>
        </div>
      </form>

      {/* Items List */}
      {items.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center transition-all duration-300">
          <p className="text-gray-500 text-lg">No items found</p>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-md">
          <div className="max-h-[400px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
            {items.map((item, index) => (
              <div
                key={item.id}
                className="px-6 py-4 border-b border-gray-100 hover:bg-blue-50 transition-all duration-200 transform hover:translate-x-1 first:rounded-t-lg last:border-b-0 group"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <Link 
                  to={'/items/' + item.id}
                  className="text-blue-600 hover:text-blue-800 font-medium transition-all duration-200 inline-flex items-center hover:translate-x-1"
                >
                  <span className="hover:underline">{item.name}</span>
                  <span className="ml-2 text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-200">→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-4 animate-fadeIn">
          <button 
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="px-5 py-2.5 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 active:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium shadow-sm hover:shadow-md transform hover:scale-105 active:scale-95 disabled:transform-none"
          >
            ← Previous
          </button>
          <span className="text-gray-600 font-medium px-4 py-2 bg-gray-50 rounded-lg">
            Page <span className="text-blue-600 font-semibold">{currentPage}</span> of {totalPages}
          </span>
          <button 
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="px-5 py-2.5 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 active:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 font-medium shadow-sm hover:shadow-md transform hover:scale-105 active:scale-95 disabled:transform-none"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}

export default Items;