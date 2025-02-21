import React from 'react';
import Navbar from '../component/Header';
import Footer1 from '../component/Footer';
import ScrollToTop from '../component/ArrowUp';

function ITProjectsPortfolio() {
  return (
    <>
      <Navbar />

      <div
        className="relative h-screen flex items-center justify-center bg-fixed bg-cover bg-center"
        style={{
          backgroundImage:
            "url('/it.png')",
        }}>
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <h1 className="text-3xl sm:text-5xl text-white font-bold mb-4">Welcome to Our IT Services</h1>
          <p className="text-base sm:text-lg text-gray-300 mx-auto">
            We provide cutting-edge IT solutions to empower businesses and drive digital transformation.
            Our comprehensive range of services is designed to enhance productivity, security, and scalability for organizations of all sizes.
          </p>
          <div class="flex mt-4">
  <a href="/src/assets/Kolvin.pdf" download="kolvin pdf">
    <button class="px-4 py-2 ml-96 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75">
      Get Profile
    </button>
  </a>
</div>
        </div>
        
      </div>

{/* Services Offered Section */}
<section className="bg-white py-16">
  <div className="container mx-auto px-4">
    <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 hover:text-blue-950">
      Services We Offer
    </h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
      {[
        {
          title: "Web Development",
          description:
            "Custom websites designed for performance and scalability.",
        },
        {
          title: "Mobile App Development",
          description:
            "Intuitive and feature-rich mobile applications.",
        },
        {
          title: "Integration Services",
          description:
            "Integration Services connect systems for seamless data flow.",
        },
        {
          title: "CTO as a Service",
          description:
            "It offers expert tech leadership on demand.",
        },
        {
          title: "AWS Consulting",
          description:
            "It optimizes cloud solutions for your business.",
        },
        {
          title: "IT Consulting",
          description:
            "Expert advice to align technology with your goals.",
        },
      ].map((service, index) => (
        <div
          key={index}
          className={`service-card bg-gray-100 p-8 sm:p-10 rounded-full shadow-blue-950 shadow-xl transition-all duration-300 group 
          ${index % 2 === 0 ? "hover:bg-sky-950" : "hover:bg-red-700"} hover:text-white`}
        >
          <h3 className="text-lg sm:text-xl font-bold text-center">{service.title}</h3>
          <p className="mt-4 text-center text-gray-600 group-hover:text-white">{service.description}</p>
        </div>
      ))}
    </div>
  </div>
</section>

<div
        className="relative h-screen flex items-center justify-center bg-fixed bg-cover bg-center"
        style={{
          backgroundImage:
            "url('/it2.png')",
        }}>
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <h1 className="text-3xl sm:text-5xl text-gray-300 font-bold mb-4">Data Science and AI Services</h1>
          <p className="text-base sm:text-lg text-gray-300 mx-auto">
          At Kolvin, we also specialize in cutting-edge Data Science and Artificial Intelligence solutions tailored to your needs.
           Whether you're looking for predictive analytics, machine learning models, automation, or AI-driven insights, we have the expertise to bring your vision to life.
          </p>
        </div>
      </div>

      {/* Data Science & AI Section */}
<section className="bg-white py-16">
  <div className="container mx-auto px-4">
    <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 hover:text-blue-950">
      Data Science & AI
    </h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
      {[
        {
          title: "Data Science & Analytics",
          description:
            "Empowering clients with data-driven strategies to enhance business performance and efficiency.",
        },
        {
          title: "Data Analysis & Testing",
          description:
            "Delivering precise data insights and robust testing solutions to ensure optimal decision-making.",
        },
        {
          title: "Data Extraction/ETL",
          description:
            "Providing seamless ETL solutions to help clients integrate and manage complex data systems.",
        },
        {
          title: "Data Mining & Management",
          description:
            "Uncovering hidden patterns and trends to support effective data-driven client strategies.",
        },
        {
          title: "Big Data Analytics",
          description:
            "Extracting actionable insights from large datasets.",
        },
        {
          title: "AI & Machine Learning",
          description:
            "Crafting intelligent solutions to automate processes and create innovative client experiences.",
        },
      ].map((service, index) => (
        <div
        key={index}
        className={`service-card bg-gray-100 p-8 sm:p-10 rounded-full shadow-blue-950 shadow-xl transition-all duration-300 group 
        ${index % 2 === 0 ? "hover:bg-sky-950" : "hover:bg-red-700"} hover:text-white`}
      >
          <h3 className="text-lg sm:text-xl font-bold text-center">{service.title}</h3>
          <p className="mt-4 text-center text-gray-600 group-hover:text-white">{service.description}</p>
        </div>
      ))}
    </div>
  </div>
</section>


      {/* Why Choose Us Section */}
      <section className="py-16 bg-gray-100 mt-14 px-4">
        <div className="max-w-4xl mx-auto text-center ">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 ">Why Choose Us?</h2>
          <div className="space-y-8 flex flex-col items-center">
            {[
              { title: "Transformation and Gains ⬇️", desc: "We help companies of all sizes realize significant business transformation, productivity gains, and cost reductions." },
              { title: "Continuous Improvement ⬇️", desc: "We work with a continuous improvement mindset to enhance processes and product quality." },
              { title: "Let's Connect to Know More ⬇️", desc: "Give us a chance to talk to you—we will add value from day one." },
            ].map((item, index) => (
              <div key={index} className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-sky-950 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
                <h3 className="text-lg sm:text-xl font-bold text-center group-hover:text-white ">{item.title}</h3>
                <p className="mt-4 text-center  group-hover:text-white ">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer1 />
      <ScrollToTop />
    </>
  );
}

export default ITProjectsPortfolio;
