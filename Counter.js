import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-md w-full">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
          Counter App
        </h1>
        
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-8 mb-8 shadow-lg">
          <p className="text-white text-center text-6xl font-bold">
            {count}
          </p>
        </div>

        <div className="space-y-4">
          <button
            onClick={increment}
            className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-6 rounded-xl shadow-lg transform transition hover:scale-105 active:scale-95"
          >
            Increment
          </button>
          
          <button
            onClick={decrement}
            className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-4 px-6 rounded-xl shadow-lg transform transition hover:scale-105 active:scale-95"
          >
            Decrement
          </button>
          
          <button
            onClick={reset}
            className="w-full bg-gray-500 hover:bg-gray-600 text-white font-bold py-4 px-6 rounded-xl shadow-lg transform transition hover:scale-105 active:scale-95"
          >
            Reset
          </button>
        </div>

        <div className="mt-8 text-center text-gray-600 text-sm">
          Click the buttons to control the counter
        </div>
      </div>
    </div>
  );
}
