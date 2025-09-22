"use client";
import React from "react";

const HomePage = () => {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-blue-800 text-center px-6">
      {/* Heading */}
      <h1 className="text-5xl font-bold mb-2">Welcome</h1>
      
      {/* Small text under heading */}
      <p className="text-lg text-gray-600 mb-8">Closely keep</p>

      {/* Image in box */}
      <div className="w-80 h-60 border border-gray-300 rounded-md overflow-hidden">
        <img
          src="ai.jpg"
          alt="Simple"
          className="w-full h-full object-cover"
        />
      </div>
    </main>
  );
};

export default HomePage;
