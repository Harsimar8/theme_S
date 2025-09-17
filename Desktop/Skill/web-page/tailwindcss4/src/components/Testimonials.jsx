import { useEffect, useRef, useState } from "react";
import { testimonials } from "../constants";

const Testimonials = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Stop observing once visible
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      id="success-stories"
      ref={sectionRef}
      className={`mt-16 tracking-wide transition-opacity duration-[1500ms] ease-in-out ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      <h2
        onClick={() => setClicked(true)}
        className={`text-3xl sm:text-5xl lg:text-6xl text-center mb-10 lg:mb-20 cursor-pointer transition-all duration-500 ${
          clicked ? "translate-y-[-10px] scale-105 text-yellow-500" : ""
        }`}
      >
        Success Stories
      </h2>

      <div className="flex flex-wrap justify-center">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className={`w-full sm:w-1/2 lg:w-1/3 px-4 py-2 transition-all duration-[1200ms] ease-in-out delay-[${index * 300}ms] ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="bg-neutral rounded-md p-6 text-md border border-neutral-800 font-thin 
                            transition-transform duration-300 hover:-translate-y-4 hover:shadow-lg">
              <p>{testimonial.text}</p>
              <div className="flex mt-8 items-start">
                <img
                  className="w-12 h-12 mr-6 rounded-full border border-neutral-300"
                  src={testimonial.image}
                  alt={testimonial.user}
                />
              </div>
              <h6>{testimonial.user}</h6>
              <span className="text-sm font-normal italic text-neutral-600">
                {testimonial.company}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
