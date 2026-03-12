import React from "react";

const NotFound = () => {
  return (
    <div className="h-[95vh] flex items-center justify-center bg-gray-50 px-6">
      <div className="text-center">
        <h1 className="text-[120px] md:text-[160px] font-extrabold text-gray-800 animate-bounce">
          404
        </h1>

        <h2 className="text-2xl md:text-3xl font-semibold text-gray-700 mt-2">
          Page Not Found
        </h2>

        <p className="text-gray-500 mt-3 max-w-md mx-auto">
          The page you're looking for doesn't exist or may have been moved.
        </p>

        <a
          href="/"
          className="inline-block mt-6 px-6 py-3 rounded-lg bg-black text-white font-medium hover:scale-105 transition-transform duration-200"
        >
          Go Back Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;