import React, { useState } from 'react';
import Navbar from '../component/Header'
import Footer1 from '../component/Footer'
import ScrollToTop from '../component/ArrowUp'


function SkillSection() {


  return (
    <>
      <Navbar />

      <section className="bg-white">

      <div
          className="relative h-96 flex items-center mt-14 justify-center bg-fixed bg-cover bg-center px-4 sm:px-6"
          style={{ backgroundImage: "url('/skills.png')" }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
          <div className="relative z-10 text-center px-6">
            <h1 className="text-3xl sm:text-4xl mt-10 md:text-5xl text-gray-300 font-bold">
             Skill Development
            </h1>
          </div>
        </div>
      <div className="container mx-auto  px-4">
  <div className="flex flex-col lg:flex-row items-center justify-between">
    {/* Left Section - gif */}
    <div className="w-full max-w-2xl">
          <img src="/skill.png" alt="" />
          </div>

    {/* Right Section - Content */}
    <div className="w-full sm:w-1/2 px-4  mt-8 sm:mt-16 text-left">
      <h3 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-6 hover:text-red-600">Skill Development Services</h3>
      <p className="text-base sm:text-lg text-gray-500 mb-4 leading-relaxed">
        At Kolvin, we are committed to empowering individuals with the skills required to succeed in today's dynamic job market. Through strategic partnerships and initiatives, we offer a range of training programs designed to foster talent, enhance employability, and drive industry standards. 
        Our skill development programs focus on sectors that are critical to India's growth, such as Electronics System Design and Manufacturing (ESDM), and various vocational training opportunities.
      </p>
      <ul className="list-disc pl-6 text-base sm:text-lg mt-6 sm:mt-10 text-gray-600">
        <li><h2 className='hover:text-red-600'> National Institute of Securities Markets (NISM)</h2></li>
        <li><h2 className='hover:text-red-600'>Pradhan Mantri Kaushal Vikas Yojana (PMKVY)</h2></li>
        <li><h2 className='hover:text-red-600'>Short-Term Training under UPSDM</h2></li>
        <li><h2 className='hover:text-red-600'>Corporate Social Responsibility (CSR) Program</h2></li>
      </ul>
    </div>
  </div>
</div>


{/* Services Offered Section */}
<section className="bg-gray-100 py-36 mt-16">
  <div className="container mx-auto px-4">
    <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 hover:text-blue-950">
      Services We Provide
    </h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-8">
      {[
        {
          title: "National Institute of Securities Markets (NISM)",
          description:
            "We specialize in providing expert guidance and services of NSIM",
        },
        {
          title: "Pradhan Mantri Kaushal Vikas Yojana (PMKVY)",
          description:
            "Kolvin delivers both Central and State components of the PMKVY.",
        },
        {
          title: "Short-Term Training under UPSDM",
          description:
            "Kolvin also partners with the Uttar Pradesh Skill Development Mission.",
        },
        {
          title: "Corporate Social Responsibility (CSR) Program",
          description:
            "At Kolvin’s, we provide skill training to underserved communities",
        },
      ].map((service, index) => (
        <div
          key={index}
          className={`service-card bg-gray-100 p-6 sm:p-8 lg:p-10 rounded-full shadow-blue-950 shadow-xl transition-all duration-300 group 
          ${index % 2 === 0 ? "hover:bg-sky-950" : "hover:bg-red-700"} hover:text-white`}
        >
          <h3 className="text-sm sm:text-sm font-bold text-center">
            {service.title}
          </h3>
          <p className="mt-4 text-center text-gray-800 text-sm group-hover:text-white">
            {service.description}
          </p>
        </div>
      ))}
    </div>
  </div>
</section>


   {/* 1st part */}
   <div className="flex flex-col md:flex-row mt-32 items-center md:items-start bg-white h-auto sm:min-h-[30rem]">
  {/* Left Side Content */}
  <div className="w-full md:w-1/2 p-6 sm:p-8 mt-6 md:mt-10 md:ml-10 text-center md:text-left flex flex-col justify-center">
    <h1 className="text-3xl font-bold mb-6 sm:mb-10 text-center text-gray-800 hover:text-red-600">
    National Institute of Securities Markets (NISM)
    </h1>
    <p className="text-gray-600">
    At Kolvin, We specialize in providing expert guidance and services for individuals and organizations looking to 
    excel in the securities markets through NISM certifications, training, and compliance support.
    </p>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
      <div className="service-card bg-gray-100 p-6 sm:p-10 border-gray-300 hover:bg-sky-950 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
        <h3 className="text-sm font-semibold text-center">Mutual Fund Distributors Certification</h3>
      </div>
      <div className="service-card bg-gray-100 p-6 sm:p-10 border-gray-300 hover:bg-red-700 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
        <h3 className="text-sm font-semibold text-center">Investment Advisor Certification</h3>
      </div>
      <div className="service-card bg-gray-100 p-6 sm:p-10 border-gray-300 hover:bg-sky-950 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
        <h3 className="text-sm font-semibold text-center">Equity and Derivatives Market Certifications</h3>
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
               src=  "/nism.png"
              alt="Placeholder Image"
              className="w-8/12 object-cover rounded-sm mt-6 ml-20"
            />
          </div>
        </div>
               {/* 2nd part */}
               <div className="flex flex-col md:flex-row mt-32 items-center md:items-start bg-white h-auto sm:h-96">
          {/* Left Side Image */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-start grayscale hover:grayscale-0 transition-all duration-300">
            <img
              src="/vikas.png"
              alt="Placeholder Image"
              className="w-9/12 object-cover md:ml-24 mt-12"
            />
          </div>

          {/* Right Side Content */}
          <div className="w-full md:w-1/2 p-8 mt-5 text-center md:text-left flex flex-col justify-center">
            <h1 className="text-3xl font-bold mb-5 text-gray-800 hover:text-red-600">
              Pradhan Mantri Kaushal Vikas Yojana (PMKVY)
            </h1>
            <p className="text-gray-600">
              Kolvin delivers both Central and State components of the PMKVY, offering government-supported skill training to empower individuals with industry-relevant expertise.
            </p>
            <div className="grid grid-cols-1 mt-6 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-sky-950 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
                <h3 className="text-xs font-semibold text-center">
                  Focuses on providing skill training in high-priority sectors.
                </h3>
              </div>
              <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-red-700 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
                <h3 className="text-xs font-semibold text-center">
                  Implemented in collaboration with state governments.
                </h3>
              </div>
              <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-sky-950 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
                <h3 className="text-xs font-semibold text-center">
                  Training programs are aligned with National Skill Development Corporation (NSDC) standards.
                </h3>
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

      {/* 3rd part */}
<div className="flex flex-col md:flex-row mt-32 items-center md:items-start bg-white h-auto sm:min-h-[30rem]">
  {/* Left Side Content */}
  <div className="w-full md:w-1/2 p-6 sm:p-8 mt-6 md:mt-10 md:ml-10 text-center md:text-left flex flex-col justify-center">
    <h1 className="text-3xl font-bold mb-6 sm:mb-10 text-center text-gray-800 hover:text-red-600">
      Short-Term Training under UPSDM
    </h1>
    <p className="text-gray-600">
      Kolvin also partners with the Uttar Pradesh Skill Development Mission (UPSDM) to offer short-term training programs designed to provide practical, job-oriented skills.
    </p>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
      <div className="service-card bg-gray-100 p-6 sm:p-10 border-gray-300 hover:bg-sky-950 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
        <h3 className="text-sm font-semibold text-center">Focus on employability in local industries</h3>
      </div>
      <div className="service-card bg-gray-100 p-6 sm:p-10 border-gray-300 hover:bg-red-700 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
        <h3 className="text-sm font-semibold text-center">Hands-on, practical training</h3>
      </div>
      <div className="service-card bg-gray-100 p-6 sm:p-10 border-gray-300 hover:bg-sky-950 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
        <h3 className="text-sm font-semibold text-center">State-supported certification for better career prospects</h3>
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
               src=  "/train.png"
              alt="Placeholder Image"
              className="w-8/12 object-cover rounded-sm mt-6 ml-20"
            />
          </div>
        </div>

       {/* 4th part */}
<div className="flex flex-col md:flex-row mt-32 items-center md:items-start bg-white h-auto sm:min-h-[30rem]">
  {/* Left Side Image */}
  <div className="w-full md:w-1/2 flex justify-center md:justify-start grayscale hover:grayscale-0 transition-all duration-300">
    <img
      src="https://www.cry.org/wp-content/uploads/corporate-social-responsibility.jpg"
      alt="CSR Program"
      className="w-10/12 sm:w-9/12 object-cover rounded-lg mt-7 sm:mt-10 md:ml-12 lg:ml-24"
    />
  </div>

  {/* Right Side Content */}
  <div className="w-full md:w-1/2 p-6 sm:p-8 md:pr-10 text-center md:text-left flex flex-col justify-center">
    <h1 className="text-3xl font-bold mb-4 sm:mb-5 text-gray-800 hover:text-red-600">
      Corporate Social Responsibility (CSR) Program
    </h1>
    <p className="text-gray-600 text-justify">
      As part of Kolvin’s Corporate Social Responsibility (CSR) initiatives, we provide skill training to underserved communities, helping individuals secure sustainable livelihoods.
      Our CSR programs are designed to promote inclusive growth by empowering underprivileged groups through free or subsidized training programs.
    </p>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-6">
      <div className="service-card bg-gray-100 p-6 sm:p-10 border-gray-300 hover:bg-sky-950 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
        <h3 className="text-xs font-semibold text-center">Training programs for economically weaker sections.</h3>
      </div>
      <div className="service-card bg-gray-100 p-6 sm:p-10 border-gray-300 hover:bg-red-700 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
        <h3 className="text-xs font-semibold text-center">Special focus on empowering women with industry-relevant skills.</h3>
      </div>
      <div className="service-card bg-gray-100 p-6 sm:p-10 border-gray-300 hover:bg-sky-950 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
        <h3 className="text-xs font-semibold text-center">Collaboration with local communities for region-specific skill development.</h3>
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


        {/* Why us? */}
        <section className='bg-gray-100 py-24 mt-14'>
          <div className="py-5  px-6 max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-12 hover:text-red-600">Why Choose Us?</h2>
            <div className="flex flex-wrap justify-center">
              <div className="max-w-full mx-auto mt-3 rounded-none">
                <div className="grid grid-cols-1 sm:grid-cols-2 mt-8 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-sky-950 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
                    <h3 className="text-lg font-bold text-center">
                      Government-Backed Programs 
                    </h3>
                    <p className="text-center mt-2 text-sm text-gray-950">Secure and trusted initiatives</p>
                  </div>
                  <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-red-700 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
                    <h3 className="text-lg font-bold text-center">
                      Certified Training 
                    </h3>
                    <p className="text-center mt-2 text-sm text-gray-950">Learn from certified experts</p>
                  </div>
                  <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-sky-950 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
                    <h3 className="text-lg font-bold text-center">
                      Industry-Relevant Curriculum 
                    </h3>
                    <p className="text-center mt-2 text-sm text-gray-950">Up-to-date courses for the market </p>
                  </div>
                  <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-red-700 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
                    <h3 className="text-lg font-bold text-center">
                      Job Placement Assistance 
                    </h3>
                    <p className="text-center mt-2 text-sm text-gray-950">Helping you land your dream job </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        
      </section>

      <Footer1 />
      <ScrollToTop />
    </>
  );
}

export default SkillSection;
