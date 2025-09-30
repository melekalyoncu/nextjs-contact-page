import React from 'react'
import Image from "next/image";

type Props = {
name: string;
text: string;
img: string;
reverse?: boolean;
};

export default function Members({name, text, img, reverse}: Props) {
  return (
    <section className={`flex flex-col bg-[#F3F6FB] shadow-2xl 
    ${reverse ? 'rounded-r-2xl rounded-l-full md:flex-row-reverse' : 'md:flex-row rounded-l-2xl rounded-r-full'} items-center my-8 max-w-6xl mx-auto px-4 md:px-8 md:mx-8`}>
      <div className="w-full md:w-1/3 p-4">
      <Image src={img} alt={name} width={200} height={200} aria-hidden />
      </div>
      <div className="w-full md:w-2/3 p-4">
        <h2 className="text-[#4F6FAE] text-2xl font-bold mb-2">{name}</h2>
        <p className="text-gray-700">{text}</p>
      </div>
    </section>
  )
}