import { useEffect, useState } from "react";
import video1 from "../assets/video1.mp4";
import video2 from "../assets/video2.mp4";
import useScrollReveal from '../hooks/useScrollReveal';

const HeroSection = () => {
  useScrollReveal();
  const whiteText = "Buuild Immersive";
  const yellowText = " experiences with VirtualR";

  const [typedWhite, setTypedWhite] = useState("");
  const [typedYellow, setTypedYellow] = useState("");

  useEffect(() => {
    let index = 0;
    const totalLength = whiteText.length + yellowText.length;

    const interval = setInterval(() => {
      if (index < whiteText.length) {
        setTypedWhite((prev) => prev + whiteText.charAt(index));
      } else if (index < totalLength) {
        const yellowIndex = index - whiteText.length;
        setTypedYellow((prev) => prev + yellowText.charAt(yellowIndex));
      } else {
        clearInterval(interval);
      }
      index++;
    }, 80);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center mt-6 lg:mt-20">
      <h1 className="text-4xl sm:text-6xl lg:text-7xl text-center tracking-wide font-bold">
        <span className="text-white">{typedWhite}</span>
        <span className="bg-gradient-to-r from-yellow-500 to-yellow-700 text-transparent bg-clip-text font-bold">
          {typedYellow}
        </span>
      </h1>

      <p className="mt-10 text-lg text-center text-neutral-500 max-w-4xl">
        Empower your creativity and bring your VR app ideas to life with our intuitive development tools. Get started today and turn your imagination into immersive reality!
      </p>

      <div className="flex justify-center my-10">
        <a
          href="#"
          className="bg-gradient-to-r from-yellow-500 to-yellow-700 text-white py-3 px-4 mx-3 rounded-md hover:opacity-90 transition"
        >
          Start for Free
        </a>
        <a
          href="#"
          className="py-3 px-4 mx-3 rounded-md border border-yellow-600 text-yellow-700 hover:bg-yellow-100 transition"
        >
          Documentation
        </a>
      </div>

      <div className="flex mt-10 justify-center gap-6">
        <video
          autoPlay
          loop
          muted
          className="rounded-lg w-1/2 border-4 border-yellow-600 shadow-lg shadow-yellow-500"
        >
          <source src={video1} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <video
          autoPlay
          loop
          muted
          className="rounded-lg w-1/2 border-4 border-yellow-600 shadow-lg shadow-yellow-500"
        >
          <source src={video2} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
    </div>
  );
};

export default HeroSection;
