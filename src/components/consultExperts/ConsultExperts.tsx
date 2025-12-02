import React from "react";
import Image from "next/image";
import girl from "../../../public/ConsultExpert/Girl.png";
import Arrow from "../../../public/ConsultExpert/Arrow.png";
import star from "../../../public/ConsultExpert/start.png";

import { MdOutlineArrowOutward } from "react-icons/md";

const ConsultExperts = () => {
  return (
    <>
      <div className="w-full bg-white lg:mt-10 ">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="bg-gradient-to-r from-[#171611] via-[#4B4617] to-[#A69A2C] lg:w-[1085px] lg:h-[537px] w-[356px] h-[438px] lg:mx-20 mx-3 relative rounded-2xl  grid lg:grid-cols-[1fr_3fr]">
            <div className="flex  ">
              <div className="bg-amber-400 lg:w-[143px] lg:h-[157px]  w-[103px] h-[113px] lg:rounded-2xl rounded-sm lg:mx-20  mx-10 absolute lg:-top-4  ">
                <Image
                  alt=""
                  src={girl}
                  className="lg:w-[236px]  lg:h-[259px]  w-[171px] h-[187px] lg:-translate-y-28  -translate-y-20"
                ></Image>

                <Image
                  alt=""
                  src={Arrow}
                  className="lg:w-[132px]  lg:h-[384px]  w-[50px] h-[288px] lg:mx-10 lg:pb-6  "
                ></Image>
              </div>
            </div>
            <div className="lg:justify-center  flex flex-col lg:text-start text-center lg:px-10  px-6 lg:items-start  items-end lg:leading-16 leading-6">
              <h1 className="lg:text-[48px] text-[20px] text-white font-bold lg:w-[657px] w-[229px] h-[78px] lg:h-[163px] lg:text-start text-center">
                Chosen by Iconic Brands, Loved by Users Everywhere
              </h1>
              <p className="lg:text-[24px] text-[12px] text-white text-base mb-6  lg:w-[625px] w-[229px] h-[63px] lg:h-[92px]">
                From smart research to captivating UX/UI design, we craft
                experiences that feel effortlessly intuitive and delightfully
                engaging at every touchpoint.
              </p>
              <div className=" lg:text-[16px] text-[7px]   lg:text-start text-center  items-center lg:py-6 py-2 lg:px-4 px-2 bg-[#FFE500]  lg:w-[249px] lg:h-[56px] w-[115px] h-[25px] flex rounded-md  lg:mt-8  lg:mx-2 mx-14 ">
                <button className=" flex ">CONSULT OUR EXPERT</button>
                <MdOutlineArrowOutward />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ConsultExperts;
