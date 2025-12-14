import React from "react";

const About = () => {
  return (
    <div className="px-6 py-12 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-amber-700 mb-4">About Random Recipe Finder</h1>

      <p className="text-gray-700 mb-4">
        Random Recipe Finder helps you discover new meals fast. Browse curated categories,
        view recipe photos, and get inspired to cook something different every day.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">Our mission</h2>
      <p className="text-gray-700 mb-4">
        Make discovering recipes simple and delightful — whether you're a beginner or a home chef.
        We focus on variety, ease of use, and beautiful food imagery.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">What we offer</h2>
      <ul className="list-disc list-inside text-gray-700 mb-4">
        <li>Browse recipes by category (pizza, salad, dessert, and more)</li>
        <li>Fast random suggestions to break meal ruts</li>
        <li>Responsive gallery that fits any screen</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2">Contact</h2>
      <p className="text-gray-700">
        Feedback or contributions are welcome — email us at <span className="font-medium">hello@randomrecipes.local</span>.
      </p>
    </div>
  );
};

export default About;