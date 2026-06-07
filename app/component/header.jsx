import chandan from "../../assets/chandan.jpeg";
import { assets } from "../../assets/assets";
import Image from "next/image";
import React from "react";

const Header = () => {
  return (
    <div
      id="top"
      className="w-11/12 max-w-3xl text-center mx-auto h-screen flex flex-col items-center justify-center gap-4"
    >
      <div>
        <Image src={chandan} alt="Chandan"  width={250} height={250} className="rounded-full"/>
      </div>

      <h3 className="flex items-end gap-2 text-xl md:text-2xl mb-3 font-Ovo">
        Hi! I'm Chandan Gulati
        <Image
          src={assets.hand_icon}
          alt=""
          className="w-6"
        />
      </h3>

      <h1 className="text-3xl sm:text-6xl lg:text-[66px] font-Ovo">
        Cloud Technology Student
      </h1>

      <p className="max-w-2xl mx-auto font-Ovo">
        I am Chandan Gulati, passionate about Web Development,
        MERN Stack, Cloud Technology and Problem Solving.
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
        <a
          href="#contact"
          className="px-10 py-3 border rounded-full bg-black text-white flex items-center gap-2"
        >
          Contact Me
          <Image
            src={assets.right_arrow_white}
            alt=""
            className="w-4"
          />
        </a>

        <a
href="/resume.pdf"
  download
  className="px-10 py-3 border rounded-full border-gray-500 flex items-center gap-2"
>
  My Resume
  <Image
    src={assets.download_icon}
    alt=""
    className="w-4"
  />
</a>
      </div>
    </div>
  );
};

export default Header;