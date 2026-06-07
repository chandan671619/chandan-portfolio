import React from "react";
import Image from "next/image";
import { assets } from "../../assets/assets";

const Footer = () => {
  return (
    <div className="mt-20">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">
          Chandan<span className="text-red-500">.</span>
        </h1>

        <div className="w-max flex items-center gap-2 mx-auto">
          <Image
            src={assets.mail_icon}
            alt="mail"
            className="w-6"
          />
          <a href="mailto:chandangulati751@gmail.com">
            chandangulati751@gmail.com
          </a>
           <div className="w-max flex items-center gap-2 mx-auto mt-3">
    <span className="text-xl">📞</span>
    <a href="tel:+919467641226">
      +91 94676 41226
    </a>
    </div>
        </div>
      </div>

      <div className="text-center sm:flex items-center justify-between border-t border-gray-400 mx-[10%] mt-12 py-6">
        <p>
          © 2026 Chandan Gulati. All rights reserved.
        </p>

        <ul className="flex items-center gap-8 justify-center mt-4 sm:mt-0">
          <li>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://github.com/chandan671619"
            >
              GitHub
            </a>
          </li>

          <li>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.linkedin.com/"
            >
              LinkedIn
            </a>
          </li>

          
        
        </ul>
      </div>
    </div>
  );
};

export default Footer;