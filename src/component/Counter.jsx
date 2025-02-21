import React, { useEffect, useState, useRef } from "react";

const AnimatedCounter = ({ target, duration, startCounting }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startCounting) return;

    let start = 0;
    const increment = target / (duration / 10); 
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        clearInterval(timer);
        setCount(target);
      } else {
        setCount(Math.ceil(start));
      }
    }, 10);
    
    return () => clearInterval(timer);
  }, [startCounting, target, duration]);

  return <span>{count}</span>;
};

const StatsSection = () => {
  const [startCounting, setStartCounting] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartCounting(true);
        }
      },
      { threshold: 0.5 } 
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <>
<div className="w-full  bg-gradient-to-r from-blue-950 via-blue-950 to-black rounded-lg shadow-lg">
<div
        ref={sectionRef}
        className="p-6 md:p-12  flex flex-col sm:flex-row sm:justify-center gap-6 max-w-[60rem] mx-auto"
      >
        
        <StatCard label="Services" target={5} duration={3000} startCounting={startCounting} />
        <StatCard label="Clients" target={100} duration={3000} startCounting={startCounting} />
        <StatCard label="Project" target={500} duration={3000} startCounting={startCounting} />
        <StatCard label="Employee" target={2000} duration={3000} startCounting={startCounting} />
        
      </div>
      <div className="w-full h-2 bg-gray-400"></div>
</div>
    </>
  );
};

const StatCard = ({ label, target, duration, startCounting }) => (
  <div className="text-center flex-1">
    <p className="text-xl md:text-4xl font-bold text-white">
      <AnimatedCounter target={target} duration={duration} startCounting={startCounting} />+
    </p>
    <p className="mt-1 md:mt-2 text-sm md:text-lg text-white">{label}</p>
  </div>
);

export default StatsSection;
