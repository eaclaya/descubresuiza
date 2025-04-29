
import React from "react";

const ServicesHeader: React.FC = () => {
  return <div className="text-center mb-12 pt-10">
      <div className="inline-block bg-red-100 text-red-800 text-sm font-medium px-3 py-1 rounded-full mb-3">
        Since 2008
      </div>
      <h1 className="text-4xl font-bold text-red-600 mb-4">Exclusive Services in Switzerland</h1>
      <p className="text-lg text-gray-600 max-w-3xl mx-auto">At Discover Switzerland, we take pride in offering a wide variety of experiences designed to make your visit to Switzerland unforgettable. With over 5 years of experience, we focus on creating unique memories through personalized tours and quality services.</p>
      <div className="mt-8 max-w-4xl mx-auto">
        <p className="text-md text-gray-500">Our local guides will accompany you every step of the way, sharing privileged knowledge about the culture, history, and secrets of every corner you visit. We distinguish ourselves by offering a completely personalized experience tailored to your interests and needs.</p>
        <p className="text-md text-gray-500 mt-4">
          Whether you wish to explore the impressive Swiss Alps, discover the charm of Zurich, immerse yourself in the authentic tradition of Appenzell, or simply enjoy the most spectacular landscapes, we have the perfect service for you. All our tours include private transportation, personal guide, and multiple photo stops to capture unforgettable memories.
        </p>
      </div>
    </div>;
};

export default ServicesHeader;
