import { useState } from 'react'
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

import './App.css'
import Home from './pages/Home';
import ServicesSection from './pages/Services';

import PayrollManagement from './pages/Pms';
import ITProjectsPortfolio from './pages/It portfolio';
import SkillSection from './pages/Skill';
import GemServices from './pages/Gem';
import Aboutus from './pages/About';
import Contact from './pages/Contact';


function App() {

  return (
    
   <Router>
      <Routes>
  <Route path="/" element={<Home />} />
          <Route path="/service" element={<ServicesSection />} />
          <Route path="/it_portfolio" element={<ITProjectsPortfolio />} />
          <Route path="/pms" element={<PayrollManagement />} />
          <Route path="/skill" element={<SkillSection />} />
          <Route path="/gem" element={<GemServices/>} />
          <Route path="/about" element={<Aboutus/>} />
          <Route path="/contact" element={<Contact/>} />
         
      </Routes>
    </Router>
    

  
  )
}

export default App
