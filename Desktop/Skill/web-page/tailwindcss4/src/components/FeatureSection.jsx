import { useEffect, useRef, useState } from "react";
import { features } from "../constants";

const FeatureSection = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Stop observing after it's visible
        }
      },
      { threshold: 0.2 } // Adjust threshold for when to trigger
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={sectionRef}
      className={`relative mt-20 border-b border-neutral-800 min-h-[800px] transition-opacity duration-[1500ms] ease-in-out ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Heading */}
      <div className="text-center">
        <span className="bg-neutral-900 text-yellow-500 rounded-full h-6 text-sm font-medium mx-2 my-1 uppercase">
          Feature
        </span>
        <h2 className="text-3xl sm:text-5xl lg:text-6xl mt-10 lg:mt-20 tracking-wide">
          Supercharge your
          <span className="bg-gradient-to-r from-yellow-500 to-yellow-700 text-transparent bg-clip-text font-bold">
            {" "}development flow
          </span>
        </h2>
      </div>

      {/* Feature cards */}
      <div className="flex flex-wrap mt-10 lg:mt-20">
        {features.map((feature, index) => (
          <div
            key={index}
            className={`w-full sm:w-1/2 lg:w-1/3 transition-all duration-[1200ms] ease-in-out delay-[${index * 200}ms] ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="flex">
              <div className="flex mx-6 h-10 w-10 p-2 bg-neutral-900 text-yellow-600 justify-center items-center rounded-full border border-yellow-500 shadow-md shadow-yellow-400">
                {feature.icon}
              </div>
              <div>
                <h5 className="mt-1 mb-6 text-xl text-yellow-700 font-semibold">
                  {feature.text}
                </h5>
                <p className="text-md p-2 mb-20 text-neutral-500">
                  {feature.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeatureSection;
