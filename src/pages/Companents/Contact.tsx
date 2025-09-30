import React from "react";
import Image from "next/image";

const Contact = () => {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen gap-8 bg-[FFF5ED] p-6">
      <h1 className="text-[#4F6FAE] font-medium text-2xl md:text-3xl">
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
          <form className="flex flex-col gap-4 bg-[#FFF5FF] p-6 rounded-lg shadow-md">
            <input
              type="text"
              placeholder="Your Name"
              className="p-2 border text-gray-400 border-gray-300 rounded"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="p-2 border text-gray-400 border-gray-300 rounded"
            />
            <textarea
              placeholder="Your Message"
              className="p-2 border text-gray-400 border-gray-300 rounded min-h-[120px]"
            ></textarea>
            <button
              type="submit"
              className="bg-[#E8A6B8] hover:bg-[#DB8FA5] active:bg-[#CF7E96] text-white
               rounded-2xl px-4 py-2"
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
