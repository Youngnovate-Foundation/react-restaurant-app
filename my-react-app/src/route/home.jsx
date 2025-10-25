import { useState } from "react";

const Home = () => {
  const [count, setCount] = useState(0);

  const increase = () => setCount((c) => c + 1);
  const decrease = () => setCount((c) => c - 1);
  const reset = () => setCount(0);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50 text-center">
      <h1 className="text-4xl font-bold text-blue-600 mb-4">
        YOUNGNOVATE REACT AND NEXT JS INTERNSHIP PROGRAM
      </h1>

      <p className="text-lg text-gray-700 mb-6">
      
      </p>

      <div className="bg-white shadow-lg rounded-xl p-8 w-80">
        <p className="text-2xl font-semibold mb-5">Count: {count}</p>

        <div className="flex justify-center space-x-4">
          <button
            onClick={decrease}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition"
          >
            Decrease
          </button>

          <button
            onClick={reset}
            className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg font-medium transition"
          >
            Reset
          </button>

          <button
            onClick={increase}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium transition"
          >
            Increase
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
