import React, { useReducer } from "react";

const initialState = { count: 0 };

const reducer = (state, action) => {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    case "reset":
      return { count: 0 };
    default:
      return state;
  }
};

function UseReducer() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6 space-y-6 text-center">
      <h2 className="text-4xl font-bold text-blue-700">Count: {state.count}</h2>

      <div className="flex gap-4">
        <button
          onClick={() => dispatch({ type: "decrement" })}
          className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-medium rounded shadow"
        >
          -
        </button>
        <button
          onClick={() => dispatch({ type: "increment" })}
          className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white font-medium rounded shadow"
        >
          +
        </button>
        <button
          onClick={() => dispatch({ type: "reset" })}
          className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white font-medium rounded shadow"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default UseReducer;
