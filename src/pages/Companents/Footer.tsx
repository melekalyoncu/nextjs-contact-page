import React from 'react'
import Image from "next/image";

const Footer = () => {
  return (
    <div className="mt-6 flex flex-col justify-center items-center gap-8 bg-[#F3F6FB] p-6">
      <Image src="/svgs/Thank-you.svg" alt="" width={200} height={200} aria-hidden />
      <p className="text-center text-2xl font-semibold text-[#4F6FAE] mb-8">Thank you for visiting our website!</p>
      <h1 className="text-center text-xl font-medium text-gray-700 mb-4">Don’t foget to share your reviews in comment section.</h1>
    </div>
  )
}

export default Footer
