import React from 'react';

const ClientsSection = () => {
  const logos = [
    "/images/inn.png",
    "/images/skymax.png",
    "/images/oel.jpeg",
    "/images/haier.jpeg",
    "/images/yuto.jpeg",
    "/images/gdn.jpeg",
    "/images/hye.jpeg",
    "/images/jj.jpeg",
    "/images/l.jpeg",
    "/images/lce.jpeg",
    "/images/mcm.jpeg",
    "/images/uplus.jpeg",
    "/images/mopo.jpeg",
    "/images/zsn.jpeg",
    
  ];

  return (
    <section className="bg-white py-12">
      <div className="max-w-screen-xl mx-auto px-4 md:px-8">
      <h2 className="text-4xl text-center font-bold mb-12 hover:text-red-600">Our Clients
        </h2>

       
        <div className="overflow-hidden relative">
          <div className="flex space-x-6 animate-slide">
            {logos.concat(logos).map((logo, index) => (
              <div key={index} className="flex-shrink-0 w-32 md:w-40 h-24 flex justify-center items-center">
                <img className="w-20 md:w-24 h-auto object-contain" src={logo} alt={`Client ${index + 1}`} />
              </div>
            ))}
          </div>
        </div>
      </div>

   
      <style>
        {`
          @keyframes slide {
            from { transform: translateX(0); }
            to { transform: translateX(-100%); }
          }
          .animate-slide {
            display: flex;
            width: max-content;
            animation: slide 20s linear infinite;
          }
        `}
      </style>
    </section>
  );
};

export default ClientsSection;
