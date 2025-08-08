import React, { useRef, useState } from 'react';

function UseRef() {
  const countcurrent = useRef(1);
  const [count, setCount] = useState(0);

  countcurrent.current += 1;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6 text-center space-y-6">
      <h2 className="text-3xl font-bold text-purple-700">useRef Example</h2>

      <button
        onClick={() => setCount(count + 1)}
        className="px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium shadow-md transition"
      >
        Click Here
      </button>

      <div className="text-lg text-gray-800">
        <p className="mt-4">
          <span className="font-semibold">useState:</span> {count}
        </p>
        <p>
          <span className="font-semibold">useRef (Mutable Value - Render Count):</span> {countcurrent.current}
        </p>
      </div>
    </div>
  );
}

export default UseRef;
