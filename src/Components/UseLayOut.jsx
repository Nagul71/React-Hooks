import React, { useState, useRef, useLayoutEffect } from 'react';

function UseLayOut() {
  const [height, setHeight] = useState(0);
  const divRef = useRef();

  useLayoutEffect(() => {
    const rect = divRef.current.getBoundingClientRect();
    setHeight(rect.height);
  }, []);

  return (
    <div className="p-4">
      <div
        ref={divRef}
        className="p-10 bg-red-400 text-white font-semibold rounded-md shadow-md"
      >
        Measure my height!
      </div>
      <p className="mt-4 text-gray-700 font-medium">
        The height of the box is: {height}px
      </p>
    </div>
  );
}

export default UseLayOut;
