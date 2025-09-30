import React from 'react'
import Header from './Companents/Header'
import Image from "next/image";
import Members from './Companents/Members';
import Contact from './Companents/Contact';
import Footer from './Companents/Footer';

const index = () => {
  return (
    <div className="container mx-auto p-4 bg-[#FFF5FF] ">
      <Header />
      <p className="mt-8 mb-8 font-bold text-2xl text-center text-[#4F6FAE]">
        Welcome to our website! We are excited to have you here. Explore our content and feel free to reach out if you have any questions.
      </p>
      <Image src="/images/5.png" alt="" width={1200} height={1200} aria-hidden />
      <Members
        name="John Doe"
        text="John is a seasoned web developer with over 10 years of experience in building responsive and user-friendly websites."
        img="/svgs/human.svg"
        reverse
      />
      <Members
        name="Jane Smith"
        text="Jane is a creative graphic designer who specializes in creating visually appealing designs that captivate audiences."
        img="/svgs/human-2.svg"
        
      />
      <Members
        name="Mike Johnson"
        text="Mike is a digital marketing expert with a knack for crafting effective online campaigns that drive engagement and conversions."
        img="/svgs/human-3.svg"
        reverse
      />
      <Contact/>
      <Footer />
    </div>
  )
}

export default index
