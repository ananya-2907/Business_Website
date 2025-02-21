import React from "react";
import Navbar from "../component/Header";
import Footer1 from "../component/Footer";
import ScrollToTop from "../component/ArrowUp";
import TeamGallery from "../component/Gallery";

function Aboutus() {

  
  const teamMembers = [
    {
      name: "Suresh Kumar Sahu",
      designation: "Director",
      image: "/mk.jpeg",
    },
    {
      name: "Raj Vishwakarma",
      designation: "Director",
      image: "/raj.png",
    },
   
    {
      name: "Sanjay Kumar",
      designation: "Operational Head",
      image: "/sanjay.jpeg",
    },
    {
      name: "Pawan Kumar",
      designation: "Manager HR",
      image: "/pawan.png",
    },
  
    {
      name: "Sachine Kumar",
      designation: "Business Head",
      image: "/sachine.png",
    },
    {
      name: "Simran",
      designation: "Business Manager",
      image: "/simran.jpeg",
    },
    {
      name: "Sonali Singh",
      designation: "IT Head",
      image: "/so.png",
    },
    {
      name: "Praveen Kumar",
      designation: "Admin Manager",
      image: "/praveen.png",
    },
  
  ];
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <div
        className="relative h-96 md:h-96 mt-12 lg:h-96 flex items-center justify-center bg-fixed bg-cover bg-center px-4 sm:px-6"
        style={{
          backgroundImage:
            "url('/key.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10 text-center px-6">
        
          <h1 className="text-3xl sm:text-4xl  md:text-5xl text-gray-300 font-bold">
            About Our Company
          </h1>
        </div>
      </div>

      {/* About Section */}
      <div className="container mx-auto mt-16 px-6 sm:px-12">
        <div className="text-left">
        <h5 className="mb-3 sm:text-xl mt-16 md:text-2xl text-blue-600 font-semibold">
            Who are we?
          </h5>
          <p className="text-lg text-gray-600 leading-relaxed mb-8 text-justify">
          "Kolvin Management Solutions Pvt. Ltd. specializes in Skill Development, Training, Certification, and Placement Services. Our energetic, experienced team is committed to delivering quality results, with a focus on vocational training and skill certification through expert consultants.

We also provide Manpower and Labour Contract Services across various sectors, including skilled, semi-skilled, and unskilled labor, housekeeping, and executive drivers. Our efficient services are tailored to meet clients' needs, reducing operational costs while maintaining high service levels.

In addition, we offer IT Services, including system integration, software solutions, and IT consultancy to help businesses improve their tech infrastructure. Corporate Social Responsibility (CSR) is another cornerstone of our operations, as we engage in community development and sustainability initiatives.

We also assist businesses with GEM Registration Services (Government e-Marketplace), offering support through the registration process and maximizing opportunities for government contracts.

At Kolvin Management Solutions, we aim to deliver exceptional services, focused on meeting our client’s specific needs with efficiency and excellence."
          </p>
        </div>

                 <div class="flex mt-4">
  <a href="/src/assets/Kolvin1.pdf" download="kolvin pdf">
    <button class="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75">
      Get Profile
    </button>
  </a>
</div>
      </div>

      {/* Vision & Mission Section */}
      <div className="container mx-auto mt-24 px-6 sm:px-12 flex flex-col md:flex-row items-center">
        {/* Text Content */}
        <div className="w-full md:w-1/2 text-center md:text-left">
          <h3 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4 ">
            Our Vision & Mission
          </h3>
          <p className="text-lg text-gray-600 leading-relaxed mb-6 text-justify">
          At Kolvin Management Solutions Pvt. Ltd., we align our services with your goals to deliver impactful results. With a focus on sustainable use of human resources, we’ve been a trusted provider to the global labor market.

Our key goal is to utilize specialized HR to meet market demands, successfully achieved through Skill Development and Certification, Manpower and Labour Contract Services, and IT Services. We also prioritize Corporate Social Responsibility (CSR) and assist businesses with GEM Registration Services to access government contracts.

By tailoring our services to your needs, we drive growth and success for both clients and the workforce.


          </p>
        </div>

        {/* Image */}
        <div className="w-full md:w-1/2 mt-8 md:mt-0 flex justify-center">
          <img
            src ="/arrow.png"
            alt="Vision & Mission"
            className="w-full max-w-xs md:max-w-md rounded-lg"
          />
        </div>
      </div>

      {/* Our Strength Section */}

                
        <div className="flex flex-col md:flex-row mt-20 mb-44 items-center md:items-start bg-white h-auto px-5 md:px-10 lg:px-20">
          {/* Left Side Image */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-start mt-8">
            <img
              src="strength.png"
              alt="Placeholder Image"
              className="w-11/12 max-w-sm ml-10 md:max-w-md lg:max-w-lg object-cover rounded-lg"
            />
          </div>

          {/* Right Side Content */}
          <div className="w-full md:w-1/2 p-5 sm:p-8 text-center flex flex-col justify-center">
          <h2 className="text-4xl text-center font-bold mb-8 ">Our Strength</h2>
            <p className="text-gray-600">We have a strong and experienced team as follows:</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-6">
              <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-sky-950 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
                <h3 className="text-sm font-semibold text-center">Manpower Outsourcing</h3>
              </div>
              <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-sky-950 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
                <h3 className="text-sm font-semibold text-center">Strength in IT Services</h3>
              </div>
              <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-sky-950 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
                <h3 className="text-sm font-semibold text-center">Contract Labour Management</h3>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-6">
              <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-sky-950 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
                <h3 className="text-sm font-semibold text-center">Commitment to CSR</h3>
              </div>
              <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-sky-950 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
                <h3 className="text-sm font-semibold text-center">Expertise in Human Resources</h3>
              </div>
              <div className="service-card bg-gray-100 p-10 border-gray-300 hover:bg-sky-950 shadow-blue-950 shadow-xl hover:text-white rounded-full transition-all duration-300">
                <h3 className="text-sm font-semibold text-center">Global Reach</h3>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white py-8 mb-20">
  <h2 className="text-4xl font-bold text-center mb-24 ">
    Meet Our <span className="text-blue-600">Team</span>
  </h2>
  <div className="container mx-auto grid mb-12 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-5xl">
    {teamMembers.map((member, index) => (
      <div
        key={index}
        className="group bg-white rounded-full shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-lg w-48 h-48 mx-auto flex flex-col items-center justify-center"
      >
        <img
          src={member.image}
          alt={member.name}
          className="w-32 h-32 object-contain rounded-full"
        />
        <div className="p-2 text-center">
          <h3 className="text-sm font-semibold">{member.name}</h3>
          <p className="text-gray-600  text-xs">{member.designation}</p>
        </div>
      </div>
    ))}
  </div>
</div>


      <Footer1 />
      <ScrollToTop />
    </>
  );
}

export default Aboutus;
