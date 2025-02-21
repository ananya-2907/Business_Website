import React from 'react'
import Navbar from '../component/Header'
import Footer1 from '../component/Footer'
import PortfolioSection from '../component/Portfolio'
import Choose from '../component/Choose'
import Looking1 from '../component/Looking'
import ClientsSection from '../component/Clients'
import ScrollToTop from '../component/ArrowUp'
import StatsSection from '../component/Counter'
import { motion } from 'framer-motion'






function Home() {
  const Example = () => {
  return (
    <div className="grid min-h-[200px] place-content-center bg-slate-900 p-4">
      <DrawOutlineButton>Hover me</DrawOutlineButton>
    </div>
  );
};
  return (

    <>

    <Navbar />
    
    <div className='main h-screen flex justify-center items-center'>
  
    <motion.div
      className="name text-4xl lg:text-6xl text-white max-w-5xl font-bold text-center tracking-wider rounded-none"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 2, ease: "easeOut" }}
    >
      KOLVIN MANAGEMENT SOLUTIONS PRIVATE LIMITED
      <motion.div
        className="short text-lg text-center text-gray-400 mt-2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2, delay: 0.5, ease: "easeOut" }}
      >
        A Successful Strategy From The First Day Of Consultation
      </motion.div>
    </motion.div>
    
    </div>
  


    <div id='about' className="flex flex-col md:flex-row items-center justify-between mx-auto max-w-6xl gap-10 px-8 py-8 lg:py-20 m-10 scroll-mt-10">
     

      {/* /* Text Division */}
        <div className="flex-1">
          <h2 className="text-4xl text-center font-bold mb-8 ">About Our Company</h2>
          <p className="text-gray-700 text-lg text-justify">
          We exclusively undertake Skill Development, Training and certification, placement services and related activities. 
          We have young, energetic, experienced and result oriented team with commitment to deliver quality based outcome. 
          Skill development, being the strongest arm, Kolvin has been set up to work and promote the vocational courses and skill certification. 
          The organisation brings its strength from the experienced professional empanelled as advisors and consultants. 
          Kolvin Management Solutions Pvt. Ltd. operates with a single mission: to deliver specific services based on client need. 
          We exclusively undertake Manpower, Labour Contract and related activities. We have young, energetic, experienced and result oriented teams alone, in the  vein of integrated Manpower follow-upteams.
          </p>

          
          {/* <div class="flex justify-center mt-9">
  <a href="/src/assets/Kolvin1.pdf" download="kolvin pdf">
    <button class="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75">
      Get Profile
    </button>
  </a>
</div> */}


        </div>

         {/* Image Division */}
       <div className="">
        <img
          src="/office.png"
          alt="Example"
          className="w-96 shadow-lg shadow-blue-950 "
        />
      </div>

      

    </div>
 <StatsSection/>
    <Choose />
 <PortfolioSection />
 
  <Looking1 />
  <ClientsSection />
  <div
        className="relative h-80 flex items-center justify-center bg-fixed bg-cover bg-center"
        style={{
          backgroundImage: "url('/handshake.jpg')",
        }}>
          
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl font-semibold mb-4 text-gray-400">Thank You For Visiting Us</h1>
         
        </div>
      </div>

  <Footer1 />
  <ScrollToTop />
  </>
  )
}

export default Home
