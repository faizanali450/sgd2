"use client";
import React from "react";

const Contact = () => {
  return (
    <section className="text-center space-y-4">
      <h1 className="text-4xl font-extrabold text-indigo-700">Contact Us</h1>
      <p className="text-gray-600 max-w-xl mx-auto">
        Have questions or want to work together? Get in touch with us!
      </p>
      <form className="max-w-md mx-auto mt-6 bg-white p-6 rounded-2xl shadow-md space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border border-gray-300 p-3 rounded-lg"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full border border-gray-300 p-3 rounded-lg"
        />
        <textarea
          placeholder="Your Message"
          className="w-full border border-gray-300 p-3 rounded-lg h-32"
        />
        <button
          type="submit"
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700"
        >
          Send Message
        </button>
      </form>
    </section>
  );
};

export default Contact;
