import React from "react";
import Image from "next/image";
import { assets, workData } from "../../assets/assets";

const Work = () => {
  return (
    <div
      id="work"
      className="w-full px-[12%] py-10 scroll-mt-20"
    >
      <h4 className="text-center mb-2 text-lg font-Ovo">
        My Portfolio
      </h4>

      <h2 className="text-center text-5xl font-Ovo">
        My Latest Work
      </h2>

      <p className="text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo">
        Welcome to my web development portfolio! Explore a collection
        of projects showcasing my expertise in MERN Stack, Cloud
        Computing, and modern web development.
      </p>

      {/* Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 my-12 max-w-7xl mx-auto">
  {workData.map((project, index) => (
    <a
      key={index}
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className="block"
    >
      <div
        className="h-80 bg-cover bg-center rounded-xl relative cursor-pointer group overflow-hidden shadow-md"
        style={{
          backgroundImage: `url(${project.bgImage})`,
        }}
      >
        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/25 transition-all duration-500"></div>

        <div className="bg-white w-11/12 rounded-lg absolute bottom-4 left-1/2 -translate-x-1/2 py-3 px-5 flex items-center justify-between duration-500 group-hover:bottom-7 shadow-lg">
          <div>
            <h3 className="font-semibold text-lg">
              {project.title}
            </h3>

            <p className="text-sm text-gray-600">
              {project.description}
            </p>
          </div>

          <div className="border border-black w-10 h-10 rounded-full flex items-center justify-center shadow-[2px_2px_0_#000] group-hover:bg-lime-300 transition-all duration-300">
            <Image
              src={assets.send_icon}
              alt="send icon"
              className="w-5"
            />
          </div>
        </div>
      </div>
    </a>
  ))}
</div>
    </div>
  );
};

export default Work;