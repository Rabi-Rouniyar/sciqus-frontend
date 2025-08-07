import React from "react";

export default function ContainerButtons() {
  const handleA = () => {
    window.alert("Action A triggered");
  };

  const handleB = () => {
    window.alert("Action B triggered");
  };

  return (
    <div className="border-2 border-orange-500 rounded-md p-4 bg-white shadow-md w-full">
      {/* Button Row - Each takes half width */}
      <div className="flex w-full mb-40">
        {/* Button A */}
        <div className="w-1/2 pr-2">
          <button
            onClick={handleA}
            className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded"
          >
            A
          </button>
          <p className="mt-2 text-center text-sm text-gray-600">
            This is Action A
          </p>
        </div>

        {/* Button B */}
        <div className="w-1/2 pl-2">
          <button
            onClick={handleB}
            className="w-full py-3 bg-white text-black font-semibold border border-black rounded hover:bg-gray-100"
          >
            B
          </button>
          <p className="mt-2 text-center text-sm text-gray-600">
            This is Action B
          </p>
        </div>
      </div>

      {/* Main Heading */}
      <div className="text-center">
        <h2 className="text-xl font-bold text-slate-800"> This is Container 5</h2>
      </div>
    </div>
  );
}
