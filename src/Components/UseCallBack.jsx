import React, { useState, useCallback } from 'react';

function Child({ onClick }) {
  console.log('Child rendered');
  return (
    <button
      onClick={onClick}
      className="px-4 py-2 mt-4 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
    >
      Click me
    </button>
  );
}

function UseCallBack() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log('Button clicked');
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <div className="bg-white p-6 rounded-xl shadow-xl text-center space-y-4 w-full max-w-md">
        <h2 className="text-2xl font-bold text-gray-800">useCallback Example</h2>
        <p className="text-lg text-gray-600">Count: {count}</p>
        <button
          onClick={() => setCount(count + 1)}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
        >
          Increment Count
        </button>
        <Child onClick={handleClick} />
      </div>
    </div>
  );
}

export default UseCallBack;
