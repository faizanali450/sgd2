"use client";
import React from "react";

const About = () => {
  return (
    <section className="space-y-4 text-center">
      <h1 className="text-4xl font-extrabold text-indigo-700">About Us</h1>
      <p className="text-gray-600 max-w-2xl mx-auto">
        We are a passionate team focused on building fast, user-friendly, and
        modern web experiences using cutting-edge technologies like Next.js and
        Tailwind CSS.
      </p>
      <div className="grid md:grid-cols-2 gap-6 mt-8">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="font-semibold text-indigo-600 text-lg">Our Mission</h2>
          <p className="text-gray-500 mt-2">
            Delivering beautiful, functional websites for everyone.
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="font-semibold text-indigo-600 text-lg">Our Vision</h2>
          <p className="text-gray-500 mt-2">
            Empowering developers with clean, scalable design systems.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
