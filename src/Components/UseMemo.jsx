import React, { useState, useMemo } from "react";

function UseMemo() {
  const [count, setCount] = useState(0);
  const [other, setOther] = useState(0);

  const expensiveCalculation = useMemo(() => {
    console.log("Calculating...");
    return count * 2;
  }, [count]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md text-center">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">useMemo Example</h2>
        <div className="mb-4">
          <p className="text-lg text-gray-700 mb-1">Count: <span className="font-semibold">{count}</span></p>
          <p className="text-lg text-gray-700 mb-1">Other: <span className="font-semibold">{other}</span></p>
          <p className="text-lg text-gray-700">
            Expensive Result (count * 2):{" "}
            <span className="font-semibold text-indigo-600">{expensiveCalculation}</span>
          </p>
        </div>
        <div className="flex flex-col space-y-2">
          <button
            onClick={() => setCount(count + 1)}
            className="bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600 transition"
          >
            Increment Count
          </button>
          <button
            onClick={() => setOther(other + 1)}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
          >
            Increment Other
          </button>
        </div>
      </div>
    </div>
  );
}

export default UseMemo;
