import React, { useEffect, useState } from 'react';

const UseEffectExample = () => {
  const [state, setState] = useState(0);
  const [count, setCount] = useState(99);

  // Runs every time `state` changes
  useEffect(() => {
    setCount(prev => prev + 1);
  }, [state]);

  const increment = () => {
    setState(prev => prev + 1);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-gray-800 p-6">
      <h1 className="text-2xl font-bold mb-4">State: {state}</h1>
      <h1 className="text-2xl font-semibold mb-6">
        Count (updated via useEffect): {count}
      </h1>
      <button
        onClick={increment}
        className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium shadow-md transition duration-200"
      >
        Click to Increase
      </button>
    </div>
  );
};

export default UseEffectExample;
