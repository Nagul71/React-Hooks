import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">
        REACT CONCEPTS AND ITS WORKING
      </h2>

      <div className="flex flex-wrap gap-4 justify-center">
        <button 
          onClick={() => navigate('/usestate')} 
          className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg shadow"
        >
          useState
        </button>

        <button 
          onClick={() => navigate('/useffect')} 
          className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white font-medium rounded-lg shadow"
        >
          useEffect
        </button>

        <button 
          onClick={() => navigate('/usecontext')} 
          className="px-6 py-2 bg-purple-500 hover:bg-purple-600 text-white font-medium rounded-lg shadow"
        >
          useContext
        </button>

        <button 
          onClick={() => navigate('/useref')} 
          className="px-6 py-2 bg-yellow-500 hover:bg-yellow-600 text-white font-medium rounded-lg shadow"
        >
          useRef
        </button>

        <button 
          onClick={() => navigate('/usereducer')} 
          className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white font-medium rounded-lg shadow"
        >
          useReducer
        </button>

        <button 
          onClick={() => navigate('/usememo')} 
          className="px-6 py-2 bg-pink-500 hover:bg-pink-600 text-white font-medium rounded-lg shadow"
        >
          useMemo
        </button>

        <button 
          onClick={() => navigate('/usecallback')} 
          className="px-6 py-2 bg-indigo-500 hover:bg-indigo-600 text-white font-medium rounded-lg shadow"
        >
          useCallback
        </button>

        <button 
          onClick={() => navigate('/uselayout')} 
          className="px-6 py-2 bg-teal-500 hover:bg-teal-600 text-white font-medium rounded-lg shadow"
        >
          useLayoutEffect
        </button>
      </div>
    </div>
  );
}

export default Home;
