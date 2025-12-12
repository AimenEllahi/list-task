import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function ItemDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('/api/items/' + id)
      .then(res => res.ok ? res.json() : Promise.reject(res))
      .then(setItem)
      .catch(() => navigate('/'));
  }, [id, navigate]);

  if (!item) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-gray-500 text-lg">Loading...</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-8">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">{item.name}</h2>
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-gray-600 font-semibold">Category:</span>
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
              {item.category}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-600 font-semibold">Price:</span>
            <span className="text-2xl font-bold text-gray-900">${item.price.toLocaleString()}</span>
          </div>
        </div>
        <button
          onClick={() => navigate('/')}
          className="mt-8 px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors font-medium"
        >
          ← Back to Items
        </button>
      </div>
    </div>
  );
}

export default ItemDetail;