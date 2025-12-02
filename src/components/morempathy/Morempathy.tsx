import React from "react";
import Image from "next/image";
import Logo from "../navbar/logo.png";
import Img1 from "../../../public/Morempathy/Img1.png";
import Img2 from "../../../public/Morempathy/Img2.png";
import Img3 from "../../../public/Morempathy/Img3.png";
import Heart from "../../../public/Morempathy/heart.png";
import line from "../../../public/Morempathy/LineImg.png";

const Morempathy = () => {
  return (
    <div className="w-full px-4 bg-white mt-10 ">
      <div className="max-w-7xl mx-auto  px-10 mb-8">
        <div className="lg:mx-16 mx-4 tracking-wider ">
          <h1 className="lg:text-[50px] text-[36px] font-bold inline-flex ">
            The{" "}
            <span className="lg:px-3 lg:pt-5 px-2 pt-2 items-center">
              <Image src={Logo} alt="" className="w-[193px] h-[47px]"></Image>
            </span>{" "}
            Edge
          </h1>
        </div>
        <div className="grid   lg:grid-cols-2 grid-cols-1 lg:mx-16 lg:my-10 my-6">
          <div className="lg:order-none order-1">
            <Image alt="" src={Img1}></Image>
          </div>
          <div className="justify-center items-start flex flex-col lg:px-10 px-4 lg:order-none order-2 lg:space-y-4 space-y-2 py-10 hover:bg-[#FFFEF4]">
            <h1 className="lg:text-xl text-xm border p-2 px-4 lg:rounded-5xl rounded-3xl">
              1
            </h1>
            <h2 className="lg:text-3xl text-[14px] font-bold">
              Empathy-First, AI-Enhanced UX Design
            </h2>
            <p className="lg:text-[24px] text-[11px] ">
              Blend human insights with AI to craft solutions that connect
              instantly.
            </p>
          </div>
          <div className="justify-center items-start flex flex-col lg:px-10 px-4 py-10 lg:order-none order-4 lg:space-y-4 space-y-2 hover:bg-[#FFFEF4]">
            <h1 className="text-xl border p-2 px-4 rounded-4xl">2</h1>
            <h2 className="lg:text-3xl text-[14px] font-bold">
              Empathy-First, AI-Enhanced UX Design
            </h2>
            <p className="lg:text-[24px] text-[11px]">
              Blend human insights with AI to craft solutions that connect
              instantly.
              <span className="">
                <Image
                  src={line}
                  alt=""
                  className="lg:inline-flex hidden lg:w-[107px] lg:h-[88px] "
                ></Image>
              </span>
            </p>
          </div>
          <div className="relative lg:order-none order-3">
            <div className="">
              <Image alt="" src={Img2}></Image>
            </div>
            <Image
              alt=""
              src={Heart}
              className="absolute inset-0 pt-10 px-3 flex"
            ></Image>
          </div>
          <div className="lg:order-none order-5">
            <Image alt="" src={Img3}></Image>
          </div>
          <div className="justify-center items-start flex flex-col lg:px-10 px-4 lg:order-none order-6 py-10 lg:space-y-4 space-y-2 hover:bg-[#FFFEF4]">
            <h1 className="text-xl border p-2 px-4 rounded-4xl">3</h1>
            <h2 className="lg:text-3xl text-[14px] font-bold">
              Empathy-First, AI-Enhanced UX Design
            </h2>
            <p className="lg:text-[24px] text-[11px] ">
              Blend human insights with AI to craft solutions that connect
              instantly.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Morempathy;
