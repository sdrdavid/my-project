import React from "react";
import Image from "next/image";
import logo1 from "../../../public/clientImg/stepLogo.png";
import image1 from "../../../public/clientImg/stepImg.png";
import logo2 from "../../../public/clientImg/cholaLogo.png";
import logo3 from "../../../public/clientImg/blockLogo.png";
import logo4 from "../../../public/clientImg/picklelogo.png";
import image2 from "../../../public/clientImg/cholaImg.png";
import image3 from "../../../public/clientImg/blockGroup.png";

import image6 from "../../../public/clientImg/pickleImg.png";
import { MdKeyboardArrowRight } from "react-icons/md";

const Client = () => {
  return (
    <>
      <div className="lg:max-w-7xl  mx-auto lg:px-4 px-2 py-3 lg:mb-14 mb-10">
        <div>
          <h1 className=" lg:text-5xl font-bold lg:px-22 px-8">
            Success in Action
          </h1>
        </div>
        <div className="lg:grid lg:grid-cols-4 flex overflow-x-auto scrollbar-hide lg:gap-10 gap-4 lg:mx-22 lg:px-0 px-4 lg:mt-10 mt-4 lg:overflow-visible ">
          <div className="relative  bg-[#004FB9] min-w-[50%]  lg:w-[262px] lg:h-[500px] w-[166px] h-[282px]  rounded-4xl   lg:space-y-10 space-y-3">
            <div className="lg:mt-10 mt-6 px-6  lg:px-5">
              <Image
                src={logo1}
                alt=""
                className="lg:w-[222px] lg:h-[70px] w-[125px] h-[39px]"
              />
            </div>
            <div className="flex justify-end text-end lg:mt-20 mt-8 pl-5">
              <Image
                src={image1}
                alt=""
                className=" lg:w-[380px] lg:h-[225px] lg:mt-0  w-[200px] h-[127px]  "
              />
            </div>
            <div className="justify-start flex lg:mt-12 mt-6 items-center lg:text-sm text-[10px] mx-4">
              <button className="text-white font-semibold  ">
                LEARN MORE{" "}
              </button>
              <MdKeyboardArrowRight className="text-white" />
            </div>
          </div>

          <div className="relative bg-[#F4898D] min-w-[50%]  lg:w-[262px] lg:h-[500px]  h-[282px] rounded-4xl shadow-3xl space-y-10">
            <div className="lg:mt-10 mt-6  px-5">
              <Image
                src={logo2}
                alt=""
                className="lg:w-[244px] lg:h-[55px] w-[137px] h-[31px]"
              />
            </div>
            <div className="justify-center flex lg:mt-28 mt-4">
              <Image
                src={image2}
                alt=""
                className="lg:w-[224px] lg:h-[135px] w-[126px] h-[90px] "
              />
            </div>
            <div className="justify-start flex lg:mt-30 mt-15 items-center lg:text-sm text-[10px] mx-4">
              <button className="text-white font-semibold  ">
                LEARN MORE{" "}
              </button>
              <MdKeyboardArrowRight className="text-white" />
            </div>
          </div>

          <div className="relative bg-[#6DBD4B] min-w-[50%] lg:w-[262px] lg:h-[500px] h-[282px] rounded-4xl shadow-3xl space-y-10">
            <div className="lg:mt-10 mt-6 justify-center flex">
              <Image
                src={logo3}
                alt=""
                className="lg:w-[174px] lg:h-[70px] w-[125px] h-[39px]"
              />
            </div>
            <div className="relative lg:mt-18 mt-8">
              <Image
                src={image3}
                alt="group"
                className="lg:w-[224px] lg:h-[194px] w-[180px]  h-[105px]"
              />
            </div>

            <div className="justify-start flex lg:mt-20 mt-8 items-center lg:text-sm text-[10px] mx-4">
              <button className="text-white font-semibold  ">
                LEARN MORE{" "}
              </button>
              <MdKeyboardArrowRight className="text-white" />
            </div>
          </div>

          <div className="relative bg-[#066375] min-w-[50%] lg:w-[262px] lg:h-[500px] h-[282px] rounded-4xl shadow-3xl space-y-10">
            <div className="lg:mt-10 mt-4  justify-center flex">
              <Image
                src={logo4}
                alt=""
                className="lg:w-[150px] lg:h-[87px] w-[90px] h-[50px]"
              />
            </div>
            <div className="justify-end flex mx-6 mb-6">
              <Image
                src={image6}
                alt=""
                className="lg:w-[211px] lg:h-[245px] h-[120px] w-[100px]"
              />
            </div>
            <div className="justify-start flex lg:mt-12  items-center lg:text-sm text-[10px] mx-4">
              <button className="text-white font-semibold  ">
                LEARN MORE{" "}
              </button>
              <MdKeyboardArrowRight className="text-white" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Client;
