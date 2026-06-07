import React from "react";
import Image from "next/image";
import chandan from "../../assets/chandan.jpeg";
import { infoList, toolsData } from "../../assets/assets";
const About = () => {
  return (
    <div id="about" className="w-full px-[12%] py-10 scroll-mt-20">
      <h4 className="text-center mb-2 text-lg font-Ovo">
        Introduction
      </h4>

      <h2 className="text-center text-5xl font-Ovo">
        About Me
      </h2>

      <div className="flex w-full flex-col lg:flex-row items-center gap-20 my-20">
        
        <div className="max-w-md">
          <Image
            src={chandan}
            alt="Chandan"
            className="w-full rounded-3xl"
          />
        </div>

        <div className="flex-1">
          <p className="mb-10 max-w-2xl font-Ovo">
            I am Chandan Gulati, a Cloud Technology student passionate about
            Web Development, MERN Stack, Cloud Computing and Problem Solving.
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl">
            {infoList.map(({ icon, title, description }, index) => (
             <li
  key={index}
  className="
    border border-gray-300
    rounded-xl
    p-6
    cursor-pointer
    transition-all
    duration-300
    hover:bg-blue-50
    hover:shadow-xl
    hover:-translate-y-2
    hover:border-blue-500
  "
>

                <Image
                  src={icon}
                  alt={title}
                  className="w-8 mb-4"
                />

                <h3 className="font-semibold mb-2">
                  {title}
                </h3>

                <p className="text-sm text-gray-600">
                  {description}
                </p>
              </li>
            ))}
          </ul>
          <h4 className="my-6 text-gray-700 font-Ovo">
  Tools I Use
</h4>

<ul className="flex items-center gap-3 sm:gap-5">
  {toolsData.map((tool, index) => (
    <li
      key={index}
      className="
        flex items-center justify-center
        w-12 sm:w-14 aspect-square
        border border-gray-400
        rounded-lg
        cursor-pointer
        transition-all duration-300
        hover:-translate-y-1
        hover:shadow-lg
        hover:bg-blue-50
      "
    >
      <Image
        src={tool}
        alt="Tool"
        className="w-5 sm:w-7"
      />
    </li>
  ))}
</ul>
        </div>

      </div>
    </div>
  );
};

export default About;