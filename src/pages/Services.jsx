import React from "react";
import ScrollToTop from '../component/ArrowUp'


const ServicesWithCover = () => {
  const services = [
    { title: "ManPower Service ", description: "Build modern and responsive websites.", icon: "👷🏾‍♂️" },
    { title: "CSR Program", description: "Create user-friendly mobile applications.", icon: "👍🏾" },
    { title: "IT Projects", description: "Design engaging and intuitive user interfaces.", icon: "💻" },
    { title: "Mutual Fund Distributors", description: "Improve your website's search rankings.", icon: "📚" },
    { title: "Carrers", description: "Deploy and manage scalable cloud solutions.", icon: "👩🏾‍💼" },
    { title: "Contact", description: "Deploy and manage scalable cloud solutions.", icon: "📲 " },
  ];

  return (
    <div className="bg-gray-900 text-white">
        {/* Cover Image Section */}
      <div
        className="relative h-screen flex items-center justify-center bg-fixed bg-cover bg-center"
        style={{
          backgroundImage: "url('https://static.vecteezy.com/system/resources/previews/047/407/854/non_2x/group-of-cheerful-businesspeople-with-leader-in-front-free-photo.jpg')",
        }}>
          
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl font-bold mb-4">Welcome to Our Services</h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Explore our diverse range of services designed to help you achieve your goals and drive your success.
          </p>
        </div>
      </div>

      {/* Services Section */}
      <div className="glass relative overflow-hidden">
        {/* Parallax Background */}
        <div
          className="absolute inset-0 bg-fixed bg-cover bg-center bg-blue-950"
        ></div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 text-center">
          <h2 className="text-4xl font-bold mb-6">Our Services</h2>
          <p className="text-lg text-white mb-12">
            We offer a wide range of professional services to meet your needs.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="relative group bg-white rounded-lg shadow-lg p-8 transition-transform transform hover:scale-105"
              >
                <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 w-20 h-20 flex items-center justify-center rounded-full bg-indigo-600 text-white text-4xl">
                  {service.icon}
                </div>
                <h3 className="mt-12 text-2xl text-gray-700 font-semibold">{service.title}</h3>
                <p className="text-gray-400 mt-4">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

       {/* Cover Image Section 2 */}
       <div
        className="relative h-screen flex items-center justify-center bg-fixed bg-cover bg-center"
        style={{
          backgroundImage: "url('https://img.freepik.com/free-photo/two-confident-business-man-shaking-hands-meeting-office-success-dealing-greeting-partner-concept_1423-185.jpg?t=st=1736529556~exp=1736533156~hmac=a2eb5ce0e3c1fe05fcee036fefc2e036e9ccaeab497ccbfd5200427326f2a7b3&w=1060')",
        }}>
          
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl font-bold mb-4">Thank You For Visiting Us</h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
           For any query contact@KolvinSupport.com
          </p>
        </div>
      </div>
      <ScrollToTop/>
    </div>
   
  );
};

export default ServicesWithCover;
