import React, { useState, useEffect } from 'react';

const ServicesSlider = () => {
  const services = [
    { bgImage: "/csr.png" },
    { bgImage: "/manpower.png" },
    { bgImage: "/itsolution.png" },
    { bgImage: 'https://vibrant-solutions.com/kb/wp-content/uploads/2024/03/training-skill-development.jpg' },
    { bgImage: '/gemm.png' },
    { bgImage: '/data.png' },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % services.length);
    }, 3000); // Change slide every 3 seconds

    return () => clearInterval(interval);
  }, [services.length]);

  return (
    <div className="container mx-auto mt-20 px-4 py-10 md:px-10 lg:px-20">
      <h2 className="text-4xl text-center font-bold mb-8 hover:text-red-600">Our Services</h2>

      <div className="relative overflow-hidden mt-20 max-w-4xl mx-auto">
        {/* Slide container */}
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {services.map((service, index) => (
            <div
              key={index}
              className="min-w-full flex-shrink-0 h-[250px] md:h-[350px] lg:h-[400px] rounded-lg shadow-lg bg-cover bg-center flex items-center justify-center"
              style={{ backgroundImage: `url(${service.bgImage})` }}
            >
             
            </div>
          ))}
        </div>
      </div>

      {/* Dots Navigation */}
      <div className="flex justify-center mt-4 space-x-2">
        {services.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              currentIndex === index ? 'bg-red-600 w-4' : 'bg-gray-300'
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default ServicesSlider;
