import React, { useState } from "react";

import Navbar from "../component/Header";
import Footer1 from "../component/Footer";
import ScrollToTop from "../component/ArrowUp";

function ServiceSection() {
  // const images = [
  //   "/1.jpeg",
  //   "/2.jpeg",
  //   "/3.jpeg",
  //   "/4.jpeg",
  //   "/5.jpeg",
  //   "/6.jpeg",
  // ];
  
return (
    <>
    <Navbar />

      <section className="bg-white">

      <div
          className="relative h-96 flex items-center mt-14 justify-center bg-fixed bg-cover bg-center px-4 sm:px-6"
          style={{ backgroundImage: "url('/payroll2.png')" }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
          <div className="relative z-10 text-center px-6">
            <h1 className="text-3xl sm:text-4xl mt-10 md:text-5xl text-gray-300 font-bold">
             Payroll Management
            </h1>
          </div>
        </div>

<div className="container  mx-auto mt-28 px-4">
  <div className="flex flex-wrap justify-between">
      
    {/* Left Section - gif */}
    
    <div className="animate1 w-full h-96 md:w-1/2 flex justify-center md:justify-start px-6 md:px-20 mb-8 md:mb-0"></div>
    

    {/* Right Section - Content */}
    <div className="w-full md:w-1/2 px-6 md:px-20 text-center md:text-left">
          <h3 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 hover:text-red-700">
            Payroll Services
          </h3>
          <p className="text-lg text-gray-700 mb-4 text-justify">
            Managing payroll efficiently is crucial for every business. Our Payroll Services ensure seamless salary processing, compliance with regulations, and optimized workforce management. 
            At Kolvin, we offer comprehensive solutions to help businesses focus on growth while we handle payroll complexities.
          </p>
          <ul className="list-disc pl-4 sm:pl-4 text-lg text-gray-800 max-w-md lg:max-w-lg text-left">
  <li className="hover:text-red-600">Manpower Outsourcing Service</li>
  <li className="hover:text-red-600">Housekeeping Services</li>
  <li className="hover:text-red-600">Payroll Processing & Statutory Compliance</li>
  <li className="hover:text-red-600">Performance Management Services</li>
  <li className="hover:text-red-600">HR Training & Development Services</li>
  <li className="hover:text-red-600">HR Consulting Services</li>
</ul>

        </div>
  </div>
</div>


{/* Services Offered Section */}
 <section className="bg-gray-100 py-16 mt-16">
  <div className="container mx-auto px-4">
    <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 ">
      Services We Provide
    </h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
      {[
        {
          title: "Manpower Outsourcing Service",
          description:
            " We help businesses find and manage skilled professionals without the hassle of direct hiring. ",
        },
        {
          title: "HouseKeeping Management Service",
          description:
            " We supply skilled and trained housekeeping staff to businesses across various industries.", },

        {
          title: "Payroll Processing & Statutory Compliance",
          description:
            " We ensure accurate salary disbursement and full compliance with tax and labor laws.",
        },
        {
          title: "Performance Management Services",
          description:
            "Enhancing employee productivity is essential for business growth.",
        },
        {
          title: "HR Training & Development Services",
          description:
            " Investing in employee development is key to success. ",
        },
        {
          title: "HR Consulting Services",
          description:
            " We provide expert guidance on optimizing HR functions and many more.",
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

{/* payroll section */}
<section className='bg-white mt-10 py-10'>

  <div className="flex flex-col md:flex-row mt-10 items-center md:items-start bg-white h-auto sm:h-96">
          {/* Left Side Content */}
          <div className="w-full md:w-1/2 p-8 mt-10 ml-10 text-center flex flex-col justify-center">
            <h1 className="text-3xl font-bold mb-10 text-gray-800">   ManPower Outsourcing Service</h1>
            <p className="text-justify text-gray-600 group-hover:text-white justify-center">
            Our Manpower Outsourcing Services help businesses find and manage skilled professionals without the hassle of direct hiring. 
            We provide flexible staffing solutions that align with your business needs, ensuring efficiency and cost-effectiveness.
            </p>
            <div className="grid grid-cols-1 mt-6 sm:grid-cols-2 md:grid-cols-3 gap-6">
              <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-sky-950 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
                <h3 className="text-sm font-semibold text-center">On-demand workforce solutions</h3>
              </div>
              <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-red-700 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
                <h3 className="text-sm font-semibold text-center">Skilled and trained professionals</h3>
              </div>
              <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-sky-950 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
                <h3 className="text-sm font-semibold text-center">Reduced administrative burden</h3>
              </div>
            </div>


            <div class="flex justify-center mt-9">
  <a href="#">
    <button class="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75">
     More
    </button>
  </a>
</div>
          </div>

          {/* Right Side Image */}
          <div className="w-full mt-5 md:w-1/2  grayscale hover:grayscale-0 transition-all duration-300">
            <img
               src=  "/man.png"
              alt="Placeholder Image"
              className="w-8/12 object-cover rounded-sm mt-6 ml-20"
            />
          </div>

        </div>


{/*Housekeeping section */}
<div className="flex flex-col md:flex-row mt-36 items-center md:items-start bg-white h-auto sm:h-96 px-6">
  {/* Left Side Image */}
  <div className="w-full mt-16 md:w-1/2 grayscale hover:grayscale-0 transition-all duration-300 flex justify-center">
    <img
      src="/contract.png"
      alt="Contract Labour Image"
      className="w-full sm:w-10/12 md:w-8/12 object-cover rounded-sm mx-auto md:ml-32"
    />
  </div>

  {/* Right Side Content */}
  <div className="w-full md:w-1/2 p-8 md:p-10 mt-5 text-center md:text-left flex flex-col justify-center">
    <h1 className="text-3xl font-bold mb-5 text-center text-gray-800">
    Housekeeping Service
    </h1>
    <p className="text-justify text-gray-600">
 
 We supply skilled and trained housekeeping staff to businesses across various industries, ensuring cleanliness, hygiene, and professional maintenance of your premises without the hassle of direct hiring.
    </p>
    <div className="grid grid-cols-1 mt-6 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
      <div className="service-card bg-gray-100 p-6 sm:p-10 border-gray-300 hover:bg-sky-950 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
        <h3 className="text-xs font-semibold text-center">Trained Housekeeping Staff</h3>
      </div>
      <div className="service-card bg-gray-100 p-6 sm:p-10 border-gray-300 hover:bg-red-700 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
        <h3 className="text-xs font-semibold text-center">Flexible Staffing Solutions</h3>
      </div>
      <div className="service-card bg-gray-100 p-6 sm:p-10 border-gray-300 hover:bg-sky-950 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
        <h3 className="text-xs font-semibold text-center">Industries We Serve: Offices,  hospitals, factories etc.</h3>
      </div>
    </div>

    <div class="flex justify-center mt-9">
  <a href="#">
    <button class="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75">
     More
    </button>
  </a>
</div>

  </div>
</div>


      
{/* payroll processing section */}

        <div className="flex flex-col md:flex-row mt-36 items-center md:items-start bg-white h-auto sm:h-96">
          {/* Left Side Content */}
          <div className="w-full md:w-1/2 p-8 mt-10 ml-10 text-center flex flex-col justify-center">
            <h1 className="text-3xl font-bold mb-10 text-gray-800">Payroll Processing & Statutory Compliance</h1>
            <p className="text-justify text-gray-600 group-hover:text-white justify-center">
            Our Payroll Processing Services ensure accurate salary disbursement and full compliance with tax and labor laws.
            </p>
            <div className="grid grid-cols-1 mt-6 sm:grid-cols-2 md:grid-cols-3 gap-6">
              <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-sky-950 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
                <h3 className="text-sm font-semibold text-center">Automated payroll processing</h3>
              </div>
              <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-red-700 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
                <h3 className="text-sm font-semibold text-center">Tax deductions & compliance management</h3>
              </div>
              <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-sky-950 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
                <h3 className="text-sm font-semibold text-center">Employee salary slips & reports</h3>
              </div>
            </div>
            <div class="flex justify-center mt-9">
  <a href="#">
    <button class="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75">
     More
    </button>
  </a>
</div>
          </div>

          {/* Right Side Image */}
          <div className="w-full mt-5 md:w-1/2  grayscale hover:grayscale-0 transition-all duration-300">
            <img
               src=  "/statue.png"
              alt="Placeholder Image"
              className="w-8/12 object-cover rounded-sm mt-6 ml-20"
            />
          </div>
        </div>


       {/* Performance Management Services Section */}
<div className="flex flex-col md:flex-row items-center mt-36 md:items-start bg-white h-auto sm:h-96 px-6">
  {/* Left Side Image */}
  <div className="w-full md:w-1/2 grayscale hover:grayscale-0 transition-all duration-300 flex justify-center">
    <img
      src="/rank.png"
      alt="Performance Management"
      className="w-full sm:w-10/12 md:w-8/12 object-cover rounded-sm mx-auto md:ml-32 mt-4"
    />
  </div>

  {/* Right Side Content */}
  <div className="w-full md:w-1/2 p-6 md:p-8 text-center md:text-left flex flex-col justify-center">
    <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">Performance Management Services</h1>
    <p className="text-gray-600 text-justify">
      Enhancing employee productivity is essential for business growth. 
      Our Performance Management Services help organizations track, evaluate, and improve employee performance.
    </p>
    <div className="grid grid-cols-1 mt-6 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
      <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-sky-950 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
        <h3 className="text-xs font-semibold text-center">KPI-based performance tracking</h3>
      </div>
      <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-red-700 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
        <h3 className="text-xs font-semibold text-center">Employee assessment and feedback systems</h3>
      </div>
      <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-sky-950 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
        <h3 className="text-xs font-semibold text-center">Goal setting and career development</h3>
      </div>
    </div>
    <div class="flex justify-center mt-9">
  <a href="#">
    <button class="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75">
     More
    </button>
  </a>
</div>
  </div>
</div>


 {/* HR Training & Development Services Section */}
<div className="flex flex-col md:flex-row mt-36 items-center md:items-start bg-white h-auto sm:h-96 px-6">
  {/* Left Side Content */}
  <div className="w-full md:w-1/2 p-6 md:p-8 text-center md:text-left flex flex-col justify-center">
    <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">HR Training & Development Services</h1>
    <p className="text-justify text-gray-600">
      Investing in employee development is key to success. 
      Our HR Training & Development Services focus on upskilling employees and equipping them with industry-relevant knowledge.
    </p>
    <div className="grid grid-cols-1 mt-6 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
      <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-sky-950 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
        <h3 className="text-sm font-semibold text-center">Leadership and soft skills training</h3>
      </div>
      <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-red-700 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
        <h3 className="text-sm font-semibold text-center">Technical and role-based training</h3>
      </div>
      <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-sky-950 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
        <h3 className="text-sm font-semibold text-center">Continuous learning programs</h3>
      </div>
    </div>
    <div class="flex justify-center mt-9">
  <a href="#">
    <button class="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75">
     More
    </button>
  </a>
</div>
  </div>

  {/* Right Side Image */}
  <div className="w-full md:w-1/2 flex justify-center mt-5 grayscale hover:grayscale-0 transition-all duration-300">
    <img
      src="/hr.png"
      alt="HR Training & Development"
      className="w-full sm:w-10/12 md:w-8/12 object-cover rounded-sm mx-auto md:ml-20 mt-4"
    />
  </div>
</div>

{/* HR Consulting Services Section */}
<div className="flex flex-col md:flex-row mt-36 items-center md:items-start bg-white h-auto sm:h-96 px-6">
  {/* Left Side Image */}
  <div className="w-full md:w-1/2 flex justify-center mt-5 grayscale hover:grayscale-0 transition-all duration-300">
    <img
      src="/hrc.png"
      alt="HR Consulting"
      className="w-full sm:w-10/12 md:w-8/12 object-cover rounded-sm mx-auto md:ml-32 mt-4"
    />
  </div>

  {/* Right Side Content */}
  <div className="w-full md:w-1/2 p-6 md:p-8 text-center md:text-left flex flex-col justify-center">
    <h1 className="text-3xl font-bold mb-5 text-gray-800 text-center">HR Consulting Services</h1>
    <p className="text-gray-600 text-justify">
      Need strategic HR solutions? 
      Our HR Consulting Services provide expert guidance on optimizing HR functions, workforce planning, and organizational development.
    </p>
    <div className="grid grid-cols-1 mt-6 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
      <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-sky-950 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
        <h3 className="text-xs font-semibold text-center">HR strategy and policy development</h3>
      </div>
      <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-red-700 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
        <h3 className="text-xs font-semibold text-center">Talent acquisition and retention strategies</h3>
      </div>
      <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-sky-950 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
        <h3 className="text-xs font-semibold text-center">Compliance and risk management</h3>
      </div>
    </div>
    <div class="flex justify-center mt-9">
  <a href="#">
    <button class="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75">
     More
    </button>
  </a>
</div>
  </div>
</div>

</section> 


 {/* Why us? */}
 <section className='bg-gray-100 py-24 mt-14'>
          <div className="py-5  px-6 max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12  ">Why Choose Us?</h2>
            <div className="flex flex-wrap justify-center">
              <div className="max-w-full mx-auto mt-3 rounded-none">
                <div className="grid grid-cols-1 sm:grid-cols-2 mt-8 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-sky-950 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
                    <h3 className="text-sm font-bold text-center">
                    Experienced HR professionals with industry expertise 
                    </h3>
                   
                  </div>
                  <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-red-700 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
                    <h3 className="text-sm font-bold text-center">
                    Customized payroll solutions tailored to your business needs 
                    </h3>
                   
                  </div>
                  <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-sky-950 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
                    <h3 className="text-sm font-bold text-center">
                    100% compliance assurance with labor laws and regulations
                    </h3>
                   
                  </div>
                  <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-red-700 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
                    <h3 className="text-sm font-bold text-center">
                    Cost-effective services to help you save time and resources
                    </h3>
                   
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* <div className="p-8 bg-gray-100">
      <h2 className="text-3xl font-bold hover:text-red-700 ml-8 text-center mb-10 ">Our Event Gallery</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-8">
        {images.map((src, index) => (
          <div key={index} className="overflow-hidden  shadow-lg">
            <img
              src={src}
              alt={`Gallery image ${index + 1}`}
              className="w-full h-60 object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        ))}
      </div>
    </div> */}
     
</section>
      <Footer1 />
      <ScrollToTop />
    </>
  );
}

export default ServiceSection;
