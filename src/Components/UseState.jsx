import React, { useState } from 'react';

const UseState = () => {
  const [state, nextstate] = useState(0);

  const increment = () => {
    nextstate(prev => prev + 1);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <h1 className="text-4xl font-bold text-blue-700 mb-6">{state}</h1>
      <button
        onClick={increment}
        className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-lg font-medium rounded-lg shadow transition duration-200"
      >
        Click to Increase the Count
      </button>
    </div>
  );
};

export default UseState;
