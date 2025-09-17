import { useEffect, useRef, useState } from "react";
import codeImg from "../assets/code.jpg";
import { checklistItems } from "../constants";
import AnimatedGridItem from "../components/AnimatedGridItem";

const WorkFlow = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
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
      id="solutions"
      ref={sectionRef}
      className={`mt-20 transition-opacity duration-[1500ms] ease-in-out ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div className="mt-20">
        <h2 className="text-3xl sm:text-5xl lg:text-6xl text-center mt-6 tracking-wide">
          Accelerate your{" "}
          <span className="bg-gradient-to-r from-yellow-500 to-yellow-700 text-transparent bg-clip-text">
            coding workflow
          </span>
        </h2>

        <div className="flex flex-wrap justify-center">
          {/* Image Section */}
          <div
            className={`p-2 w-full lg:w-1/2 transition-all duration-[1200ms] ease-in-out ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <img src={codeImg} alt="Code" />
          </div>

          {/* Checklist Section */}
          <div className="pt-12 w-full lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {/* Static First Line */}
            <AnimatedGridItem
              item={{
                title: "Code Merge Made Easy",
                description: "Streamline your Git workflow with intuitive merge tools.",
              }}
              index={0}
              isVisible={true}
            />

            {/* Animated Grid Items */}
            {checklistItems.slice(1).map((item, index) => (
              <AnimatedGridItem
                key={index}
                item={item}
                index={index + 1}
                isVisible={isVisible}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkFlow;
