import React, { useState } from "react";
import Navbar from "../component/Header";
import Footer1 from "../component/Footer";
import GoogleMap from "../component/GoogleMaps";
import emailjs from "@emailjs/browser";
import ScrollToTop from "../component/ArrowUp";

const Contact = () => {
  const [formData, setFormData] = useState({
  
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("Sending... ⏳");

    emailjs
      .send(
        "service_ybk3bw7",
        "template_5en5ipp",
        formData,
        "gA5fsOKz8BxT1X1SS"
      )
      .then(
        (response) => {
          console.log("SUCCESS!", response.status, response.text);
          setStatus("Message sent successfully!");
          setFormData({
           
            name: "",
            phone: "",
            email: "",
            message: "",
          });
        },
        (error) => {
          console.error("EmailJS Error:", error);
          setStatus("Failed to send message.");
        }
      );
  };

  return (
    <>
      <Navbar />
      <section className="bg-white">
        <div
          className="relative h-96 flex items-center justify-center bg-fixed bg-cover bg-center px-4 sm:px-6"
          style={{ backgroundImage: "url('/jo.png')" }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
          <div className="relative z-10 text-center px-6">
            <h1 className="text-3xl sm:text-4xl mt-14 md:text-5xl text-gray-300 font-bold">
              Get in Touch
            </h1>
          </div>
        </div>

        <div className="min-h-screen flex flex-col lg:flex-row items-center justify-center mt-24 px-4 sm:px-6 lg:px-12">
          <div className="w-full lg:w-1/2 mb-8 mr-12  lg:mb-0">
            <img
              src="/call.png"
              alt="Example Image"
              className="w-full h-auto  object-cover"
            />
          </div>

          <div className="w-full lg:w-1/3 bg-gradient-to-r from-blue-950 via-gray-900 to-black shadow-blue-950 shadow-xl p-8 rounded-lg">
            <h2 className="text-3xl font-bold text-white text-center mb-8">
              Let's Get Started! ✅
            </h2>

            {status && (
              <p className={`text-center font-semibold ${status.includes("✅") ? "text-green-600" : "text-red-600"}`}>
                {status}
              </p>
            )}

            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6">
              <div>
                <label className="block text-sm font-medium text-white mb-2">Your Name*</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your Name"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-2">Phone Number*</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Your Phone Number"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-2">Email Address*</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Your Email"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-2">Message*</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Your Message"
                  required
                  className="w-full px-4  py-4 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                ></textarea>
              </div>

              <div className="text-center">
                <button
                  type="submit"
                  className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-all duration-300"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="flex flex-col items-center space-y-8 p-8 bg-gray-100 w-full">
          <div className="container mx-auto px-6 md:px-12 lg:px-24">
            <div className="flex flex-col lg:flex-row items-center justify-center gap-10">
              <div className="bg-white rounded-lg p-8 w-full lg:w-1/2 border-gray-300">
                <h2 className="text-3xl font-bold text-center text-blue-900 mb-14 hover:text-red-700">
                  Contact Us
                </h2>

         
            <h2 className="text-xl font-semibold text-blue-900">
              Office Address
            </h2>
            <p className="text-gray-700 mt-2 text-sm">
              221, G-Block, Sector-63, Noida, 201301.
            </p>

            <h2 className="text-xl font-semibold text-blue-900 mt-6">
              Office Timings
            </h2>
            <p className="text-gray-700 text-sm">Monday - Saturday: 9:15 AM - 6:30 PM</p>
            <p className="text-gray-700 text-sm">Sunday: Closed</p>

            <h2 className="text-xl font-semibold text-blue-900 mt-6">
              Contact Information
            </h2>
                <p className="text-gray-700 text-sm">📞 Phone: +91 1204289841</p>
                <p className="text-gray-700 text-sm">📧 Email: info@kolvinmspl.com</p>
              </div>

              <div className="w-full max-w-96">
                <GoogleMap />
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer1 />
      <ScrollToTop />
    </>
  );
};

export default Contact;
