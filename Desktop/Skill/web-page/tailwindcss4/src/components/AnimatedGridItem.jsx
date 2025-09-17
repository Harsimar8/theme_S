// src/components/AnimatedGridItem.jsx
import { CheckCircle2 } from "lucide-react";

const AnimatedGridItem = ({ item, index, isVisible }) => {
  return (
    <div
      className={`flex flex-col justify-start items-start transform transition-all duration-[1000ms] ease-out hover:scale-105 hover:shadow-md ${
        isVisible
          ? "opacity-100 scale-100 rotate-0 translate-y-0"
          : "opacity-0 scale-80 -rotate-6 translate-y-6"
      }`}
      style={{ transitionDelay: `${index * 2000}ms` }}
    >
      <div className="text-green-400 mb-4 bg-neutral-900 h-10 w-10 p-2 justify-center items-center rounded-full flex">
        <CheckCircle2 />
      </div>
      <div>
        <h5 className="mb-2 text-xl">{item.title}</h5>
        <p className="text-md text-neutral-500">{item.description}</p>
      </div>
    </div>
  );
};

export default AnimatedGridItem;
