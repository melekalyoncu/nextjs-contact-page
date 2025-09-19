import React from 'react'
import Image from "next/image";

const Header = () => {
  return (
      <div className="relative w-full h-screen bg-gray-50 overflow-hidden">
        {/* Büyük daire */}
        <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-white shadow-2xl"></div>

        {/* Orta daire */}
        <div className="absolute top-40 -right-20 w-60 h-60 rounded-full bg-white shadow-xl"></div>

        {/* Küçük daire */}
        <div className="absolute bottom-10 right-10 w-40 h-40 rounded-full bg-white shadow-lg"></div>

        {/* İçerik */}
        <div className="flex items-center justify-center h-full">
          <h1 className="text-4xl font-serif tracking-widest text-gray-700">
            CONTACT US
          </h1>
        </div>
        <div className="absolute bottom-0 w-full h-16 bg-gradient-to-t from-gray-50 to-transparent flex justify-between items-center g-gray-100 p-4 mb-7">

          <Image src="/svgs/1.svg" alt="" width={200} height={200} aria-hidden />
          <Image src="/svgs/2.svg" alt="" width={200} height={200} aria-hidden />
          <Image src="/svgs/3.svg" alt="" width={200} height={200} aria-hidden />

        </div>
      </div>
  )
}

export default Header
