import React from 'react';
import Navbar from '../component/Header';
import Footer1 from '../component/Footer';
import ScrollToTop from '../component/ArrowUp';

function GemServices() {
  return (
    <>
      <Navbar />
      <div
          className="relative h-96 flex items-center mt-12 justify-center bg-fixed bg-cover bg-center px-4 sm:px-6"
          style={{ backgroundImage: "url('/thumbs.png')" }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
          <div className="relative z-10 text-center px-6">
            <h1 className="text-3xl sm:text-4xl mt-10 md:text-5xl text-gray-300 font-bold">
            Government e-marketplace
            </h1>
          </div>
        </div>
      <div className="container mx-auto mt-28 px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left Section - Image */}
          <div className="w-full md:w-1/2 flex mt-10 justify-center md:justify-start">
            <img
              src="/gem.png"
              alt="GeM Services"
              className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg rounded-lg"
            />
          </div>
          {/* Right Section - Content */}
          <div className="w-full md:w-1/2 text-left px-4">
            <h3 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4 hover:text-red-600">GEM Registration Services</h3>
            <p className="text-lg text-gray-500 mb-4 text-justify">
              At Kolvin's, We specialize in helping businesses register, manage, and grow on the Government e-Marketplace (GeM) platform. 
              Our expert team ensures a smooth onboarding process, compliance with GeM policies, and strategic guidance to secure government contracts effectively.
            </p>
            <ul className="list-disc pl-6 text-lg text-gray-600 space-y-2">
              <li className='hover:text-red-600'>GeM Registration Services</li>
              <li className='hover:text-red-600'>Product Listing and Catalog Management</li>
              <li className='hover:text-red-600'>Bid and Tender Assistance</li>
              <li className='hover:text-red-600'>Training and Consultation</li>
            </ul>
          </div>
        </div>
      </div>

  {/* What is GeM Section */}

  
<div className="container  mx-auto mt-28 px-4">
  <div className="flex flex-col md:flex-row items-center justify-between gap-6">
    {/* Left Section - Content */}
    <div className="w-full md:w-1/2 text-center md:text-left px-4">
      <h3 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">What is GeM?</h3>
      <p className="text-lg text-gray-500 mb-4 text-justify">
      The Government e-Marketplace (GeM) is a digital platform launched by the Government of India to facilitate transparent and efficient procurement of goods and services by government departments, organizations, and Public Sector Undertakings (PSUs). 
      It is a one-stop solution designed to enhance ease of doing business for vendors and ensure fair and open procurement for government buyers.
      </p>
    </div>
    {/* Right Section - Image */}
    <div className="w-full md:w-1/2 flex justify-center md:justify-end">
      <img
        src="https://img.freepik.com/free-vector/ecommerce-infography-with-smartphone_1172-125.jpg"
        alt="What is GeM"
        className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg rounded-lg "
      />
    </div>
  </div>
</div>

{/* Services Offered Section */}
<section className="bg-white py-16 mt-12">
  <div className="container mx-auto px-4">
    <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 hover:text-blue-950">
    Our GeM Services
    </h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
      {[
        {
          title: "GeM Registration Services",
          description:
            " Assistance in registering your business on the GeM portal. ",
        },
        {
          title: "Product Listing & Management",
          description:
            " Managing product catalogs as per GeM guidelines. ",
        },
        {
          title: "Bid and Tender Assistance",
          description:
            "Guidance in identifying and applying for tenders.",
        },
        {
          title: "Training and Consultation",
          description:
            "Sessions to help you navigate the GeM platform.",
        },
        {
          title: "Order and Payment Management",
          description:
            " Ensuring smooth transactions and order handling. ",
        },
        {
          title: "Compliance and Updates",
          description:
            "Keeping you updated with GeM policies.",
        },
      ].map((service, index) => (
        <div
        key={index}
        className={`service-card bg-gray-100 p-8 sm:p-10 rounded-full shadow-blue-950 shadow-xl transition-all duration-300 group 
        ${index % 2 === 0 ? "hover:bg-sky-950" : "hover:bg-red-700"} hover:text-white`}
      >
          <h3 className="text-sm sm:text-lg font-bold text-center">{service.title}</h3>
          <p className="mt-4 text-center text-gray-600 text-sm group-hover:text-white">{service.description}</p>
        </div>
      ))}
    </div>
  </div>
</section>

       {/* Why us? */}
       <section className='bg-gray-100 py-24 mt-14'>
          <div className="py-5  px-6 max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12 ">Why Choose Us?</h2>
            <div className="flex flex-wrap justify-center">
              <div className="max-w-full mx-auto mt-3 rounded-none">
                <div className="grid grid-cols-1 sm:grid-cols-2 mt-8 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-sky-950 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
                    <h3 className="text-sm font-bold text-center">
                    Hassle-Free GeM Registration
                    </h3>
                   
                  </div>
                  <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-red-700 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
                    <h3 className="text-sm font-bold text-center">
                    Optimized Product Listings
                    </h3>
                   
                  </div>
                  <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-sky-950 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
                    <h3 className="text-sm font-bold text-center">
                    Expert Bid & Tender Assistance
                    </h3>
                   
                  </div>
                  <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-red-700 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
                    <h3 className="text-sm font-bold text-center">
                    Comprehensive Training & Consultation
                    </h3>
                   
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

      <Footer1 />
      <ScrollToTop />
    </>
  );
}

export default GemServices;
