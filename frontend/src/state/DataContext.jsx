import React, { createContext, useCallback, useContext, useState } from 'react';

const DataContext = createContext();

export function DataProvider({ children }) {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [limit] = useState(10); // Items per page

  const fetchItems = useCallback(async (isActive, page = 1, query = '') => {
    const offset = (page - 1) * limit;
    const params = new URLSearchParams({
      limit: limit.toString(),
      offset: offset.toString(),
    });
    
    if (query) {
      params.append('q', query);
    }

    const res = await fetch(`http://localhost:4001/api/items?${params}`);
    const json = await res.json();
    
    if (isActive && isActive()) {
      // Handle both old format (array) and new format (object with items)
      if (Array.isArray(json)) {
        setItems(json);
        setTotal(json.length);
      } else {
        setItems(json.items || []);
        setTotal(json.total || 0);
      }
      setCurrentPage(page);
    }
  }, [limit]);

  return (
    <DataContext.Provider value={{ 
      items, 
      total,
      currentPage,
      searchQuery,
      limit,
      setSearchQuery,
      setCurrentPage,
      fetchItems 
    }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);