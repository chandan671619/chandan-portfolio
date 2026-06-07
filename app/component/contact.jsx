"use client";

import React, { useState } from "react";

const Contact = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();

    setResult("Sending...");

    const formData = new FormData(event.target);

    formData.append(
      "access_key",
      "e623de99-2582-4b91-94b0-1f852ddba6a5"
    );

    const response = await fetch(
      "https://api.web3forms.com/submit",
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await response.json();

    if (data.success) {
      setResult("✅ Message sent successfully!");
      event.target.reset();
    } else {
      setResult("❌ Failed to send message.");
    }
  };

  return (
    <div
      id="contact"
      className="w-full px-[12%] py-16 scroll-mt-20"
    >
      <h4 className="text-center mb-2 text-lg font-Ovo">
        Connect with me
      </h4>

      <h2 className="text-center text-5xl font-Ovo">
        Get in Touch
      </h2>

      <p className="text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo">
        I'd love to hear from you! Feel free to send me a message.
      </p>

      <form
        onSubmit={onSubmit}
        className="max-w-2xl mx-auto"
      >
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            required
            className="p-4 border border-gray-400 rounded-lg outline-none"
          />

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            required
            className="p-4 border border-gray-400 rounded-lg outline-none"
          />
        </div>

        <textarea
          name="message"
          rows="6"
          placeholder="Enter your message"
          required
          className="w-full p-4 border border-gray-400 rounded-lg outline-none mb-6"
        ></textarea>

        <button
          type="submit"
          className="py-3 px-8 bg-black text-white rounded-full flex items-center gap-2 mx-auto hover:bg-lime-300 hover:text-black hover:shadow-[4px_4px_0_#000] transition-all duration-300"
        >
          Submit Now ↗
        </button>

        <p className="text-center mt-4 text-sm">
          {result}
        </p>
      </form>
    </div>
  );
};

export default Contact;