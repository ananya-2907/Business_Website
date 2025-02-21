import { Link } from "react-router-dom";
import React from "react";

const Looking1 = () => {
  const portfolioItems = [
    {
      title: "Payroll Services",
      image: "/pay.png",
      link: "/pms",
      
    },
    {
      title: "IT Solutions",
      image:
         "/code.png",
         link:"/it_portfolio",
    },
    {
      title: "Skill Development Services",
      image:
       "/skilll.png",
       link:"/skill",
    },
    {
      title: "GEM Services",
      image:
        "/gemm.png",
        link:"/gem",
    },
  ];

  return (
    <section className="pb-24 bg-gray-100">
      {/* Heading */}
      <div className="text-center py-16">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">
          What Are You <span className="text-blue-600">Looking For?</span>
        </h2>
      </div>

      {/* Portfolio Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {portfolioItems.map((item, index) => (
           <Link to={item.link}>
             <div
              key={index}
              className="bg-white rounded-lg shadow-lg overflow-hidden transition-transform transform hover:scale-105"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-52 object-cover grayscale hover:grayscale-0 transition-all duration-300"
              />
              {/* Content */}
              <div className="p-4 text-center">
                <h3 className="text-xl font-semibold text-gray-800">{item.title}</h3>
              </div>
            </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Looking1;
