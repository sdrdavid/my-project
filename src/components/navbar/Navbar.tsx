"use client";

import React from "react";
import Image from "next/image";
import logo from "./logo.png";
import Link from "next/link";
import { MdOutlineArrowOutward } from "react-icons/md";
import { RiMenu4Fill } from "react-icons/ri";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <header className=" ">
        <div className="lg:max-w-7xl hidden  mx-auto  md:px-4 py-9 lg:flex md:flex justify-between items-center  ">
          <div className="">
            <Image src={logo} alt="" />
          </div>
          <div className=" lg:text-sm md:text-xs font-bold lg:space-x-8  md:space-x-2">
            <Link href="#">HOME </Link>
            <Link href="#">ABOUT US </Link>
            <Link href="#">OUR SERVICES</Link>
            <Link href="#">PORTFOLIO</Link>
          </div>

          <div className="relative ">
            <button className="bg-[#FFE500] text-base font-bold rounded-xl text-center lg:px-8 lg:p-3 md:px-6 md:p-2">
              CONTACT US{" "}
              <span className="text-xl lg:ml-2 absolute">
                <MdOutlineArrowOutward />
              </span>
            </button>
          </div>
        </div>

        {/* Mobile navbar */}
        <div className="max-w-7xl  lg:hidden  md:hidden mx-auto px-2 ml-4 py-6 flex justify-between items-center  ">
          <div className="flex ">
            <Image src={logo} alt="" width={122} />
          </div>

          <div className="flex items-center   ">
            <RiMenu4Fill
              className="text-xl"
              onClick={() => {
                setIsOpen(!isOpen);
              }}
            />

            <div className="text-xs font-bold  text-center  px-2 bg-[#FFE500]  w-[108px] h-[35px] flex rounded-lg mx-2 ">
              <button className="  ">CONTACT US</button>
              <span className="text-sm  items-center  flex">
                <MdOutlineArrowOutward />
              </span>
            </div>
          </div>
        </div>

        
          <div className={`fixed top-0 left-0 space-y-10 px-6 py-12 bg-white   transition-transform duration-300 ${isOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"} ` }>
            <div>
              <Image src={logo} alt="" />
            </div>
            <div className="font-bold flex flex-col text-sm space-y-12 pt-8">
              <Link href="#">HOME </Link>
              <Link href="#">ABOUT US </Link>
              <Link href="#">OUR SERVICES</Link>
              <Link href="#">PORTFOLIO</Link>
            </div>

            <div className="text-xs font-bold  text-center items-center  px-2 bg-[#FFE500]  w-[108px] h-[35px] flex rounded-lg mt-20  ">
              <button className=" flex ">CONTACT US</button>
              <MdOutlineArrowOutward />
             
            </div>
          </div>
    
      </header>
    </>
  );
};

export default Navbar;
