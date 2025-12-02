import React from "react";
import Image from "next/image";
import heart from "../../../public/RecentPro/heart.png";
import MgLogo from "../../../public/RecentPro/MgLogo.png";
import MgImg from "../../../public/RecentPro/MgImg.png";
import SarvaImg from "../../../public/RecentPro/SarvaImg.png";
import WinguLogo from "../../../public/RecentPro/WinguLogo.png";
import WinguImg from "../../../public/RecentPro/WinguImg.png";
import UmobLogo from "../../../public/RecentPro/UMobLogo.png";
import UmobImg from "../../../public/RecentPro/UMobImg.png";
import veloLogo from "../../../public/RecentPro/VeloLogo.png";
import veloimg from "../../../public/RecentPro/VeloImg.png";

const RecentProject = () => {
  return (
    <>
      <div className="w-full bg-white mt-6">
        <div className="max-w-7xl mx-auto px-8">
          {/* Mg group */}
          <div className="">
            <div className="flex lg:gap-x-4 lg:px-14">
              <h1 className="font-bold lg:text-[50px] text-[36px]">Recent Projects</h1>
              <Image src={heart} alt="" className="lg:w-[93px] lg:h-[90px] w-[46px] h-[41px]"></Image>
            </div>

            <div className="relative bg-gradient-to-r from-[#D3F0E8] rounded-md to-[#F3F8F8]  lg:mx-14 lg:mt-10   mb-4 flex flex-col lg:flex-row">
              <div className="lg:w-[418px] lg:h-[405px] w-[355px] h-[384px] lg:py-10 py-8 lg:px-10 px-6 flex-1">
                <h1 className="font-bold text-2xl">Website designers</h1>
                <p className="pt-6 text-[16px]">
                  Innovative, high-quality real estate spaces designed to
                  inspire and elevate lifestyles.
                </p>
                <Image src={MgLogo} alt="" className="lg:pt-20 pt-10"></Image>
              </div>
              <div className="lg:pt-1">
                <Image alt="" src={MgImg} className="w-[639px]"></Image>
              </div>
            </div>
          </div>

          {/* Sarva Part */}

          <div className="grid lg:grid-cols-[2fr_1fr] grid-cols-1 lg:mx-14 mx-0 bg-white rounded-md gap-4 mb-4">
            <div className="bg-gradient-to-r from-[#FCF1B9] to-[#FFC8AF]  lg:p-12 p-8">
              <h1 className="font-bold lg:text-2xl text-xl">Mobile App Designs</h1>
              <p className="lg:text-[16px] text-[13px] ">
                A wellness platform helping you stay fit, focused, and mentally
                balanced on the go.
              </p>

              <div className="lg:pt-20 pt-10 hover:scale-110 transform transition duration-500">
                <Image alt="" src={SarvaImg}></Image>
              </div>
            </div>

            <div className="bg-gradient-to-b from-[#CFDFF4] rounded-md to-[#0E59BD] lg:w-[418px] lg:h-[613px]  overflow-hidden lg:p-12 p-8 group ">
              <div className="lg:gap-y-4 ">
                <h1 className="font-bold lg:text-2xl text-xl">Mobile App Designs</h1>
                <p className="lg:text-[16px] text-[13px]">
                  A smart shipping and fleet platform built to streamline
                  logistics for shippers and fleet owners.
                </p>
              </div>
              <div className="pt-8 gap-6 flex flex-col rounded-md items-center">
                <Image alt="" src={WinguLogo} className=""></Image>
                <Image
                  alt=""
                  src={WinguImg}
                  className="group-hover:scale-110 transform transition duration-600 lg:pt-12  "
                ></Image>
              </div>
            </div>
          </div>

          {/* U mobile Part */}

          <div className="relative lg:px-12 px-2 grid lg:grid-cols-[3fr_2fr] space-x-4 rounded-md bg-white lg:mx-2 mx-0 lg:mb-7 mb-10 lg:space-y-0 space-y-6">
            <div className="bg-gradient-to-b from-[#FFF5EC] to-[#FFDAB8] lg:w-[628px] lg:h-[365px] w-[352px] h-[205px]  flex flex-row items-center lg:p-10 p-4">
              <div className=" lg:space-y-4  space-y-2 flex-1 ">
                <Image src={UmobLogo} alt="" className="w-[33px] h-[41px]"></Image>
                <p className="lg:text-[16px] text-[12px] font-base">
                  A modern, data-driven telco with agile infrastructure and deep
                  customer insight.
                </p>
              </div>
              <div className="items-center justify-center rounded-md flex lg:px-12 px-4 ">
                <Image
                  alt=""
                  src={UmobImg}
                  className="lg:w-[217px] lg:h-[324px] w-[122px] h-[181px] "
                ></Image>
              </div>
            </div>

            <div className="bg-gradient-to-tr flex from-[#CBB9FF] rounded-md via-[#F5F7FE] to-[#FFA8C5] lg:py-6 py-3 lg:px-6 px-3 items-center relative overflow-visible  lg:w-[466px] lg:h-[363px] w-[318px] h-[233px]">
              <div className=" lg:space-y-2 space-y-10 space-x-10 flex-1">
                <p className="lg:text-[16px] text-[12px] px-4">
                  A modern HRMS that simplifies payroll, leave, and reviews with
                  a clean, intuitive interface.
                </p>
                <Image alt="" src={veloLogo} className="lg:pt-10 lg:w-[116px] lg:h-[94px] w-[74px] h-[60px]"></Image>
              </div>
              <div className="absolute lg:right-[-50px] lg:bottom-[-50px]   right-[-40px] bottom-[-40px]">
                <Image
                  alt=""
                  src={veloimg}
                  className="lg:w-[180px] lg:h-[371px]  w-[136px] h-[260px] lg:pt-10 pt-6"
                ></Image>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default RecentProject;
