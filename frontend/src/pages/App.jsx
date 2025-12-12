import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Items from './Items';
import ItemDetail from './ItemDetail';
import { DataProvider } from '../state/DataContext';

function App() {
  return (
    <DataProvider>
      <nav className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
        <Link to="/" className="text-xl font-semibold text-gray-800 hover:text-blue-600 transition-colors">
          Items
        </Link>
      </nav>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<Items />} />
          <Route path="/items/:id" element={<ItemDetail />} />
        </Routes>
      </div>
    </DataProvider>
  );
}

export default App;