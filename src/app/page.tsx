"use client";
import React from "react";

const Home = () => {
  return (
    <section className="text-center">
      <img
        src="/feroz.jpg"
        alt="Banner"
        className="w-110 h-110 rounded-2xl shadow-xl mb-5"
      />
      <h1 className="text-4xl font-extrabold text-indigo-700 mb-3">
        Welcome to NextSite
      </h1>
      <p className="text-gray-600 mb-10">
        A modern web experience built using Next.js 15, TypeScript, and Tailwind CSS.
      </p>

      <div className="grid md:grid-cols-3 gap-6">
        {["Fast", "Responsive", "Modern"].map((item) => (
          <div
            key={item}
            className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition"
          >
            <h2 className="text-xl font-semibold text-indigo-600">{item}</h2>
            <p className="text-gray-500 mt-2">
              {item} design with clean and reusable code components.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Home;
