import React from "react";
import Image from "next/image";

const Contact = () => {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen gap-8 bg-amber-100 p-6">
      <h1 className="text-blue-500 font-medium text-2xl md:text-3xl">
        Let’s Talk With Us
      </h1>

      <div className="flex flex-col md:flex-row justify-between items-center gap-8 w-full max-w-5xl bg-white rounded-xl shadow-lg p-6">
        {/* Görsel */}
        <div className="flex-1 flex justify-center">
          <Image
            src="/svgs/facetime-meeting.svg"
            alt="Meeting Illustration"
            width={400}
            height={400}
            priority
            className="max-w-full h-auto"
          />
        </div>

        {/* Form */}
        <div className="flex-1 w-full">
          <form className="flex flex-col gap-4 bg-amber-50 p-6 rounded-lg shadow-md">
            <input
              type="text"
              placeholder="Your Name"
              className="p-2 border border-gray-300 rounded"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="p-2 border border-gray-300 rounded"
            />
            <textarea
              placeholder="Your Message"
              className="p-2 border border-gray-300 rounded min-h-[120px]"
            ></textarea>
            <button
              type="submit"
              className="bg-amber-500 text-white p-2 rounded hover:bg-amber-600 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
