"use client";
import React from "react";

const Home: React.FC = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center p-6">
      <h1 className="text-4xl font-bold mb-4">Welcome to My Next.js 15 Site</h1>
      <img
        src="picture.jpg"
        alt="Sample"
        className="w-40 h-40 mb-6"
      />
      <p className="text-lg text-gray-700">
        This is the Home Page built with Next.js, TypeScript, and Tailwind CSS.
      </p>
    </main>
  );
};

export default Home;
