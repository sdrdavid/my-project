import React from "react";
import Logo from "../../../public/footer/logo2.png";
import icon1 from "../../../public/footer/insta.png";
import icon2 from "../../../public/footer/X.png";
import icon3 from "../../../public/footer/linkdin.png";
import bigLogo from "../../../public/footer/bigLogo.png"
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <>
      <div className="w-full bg-black lg:mt-10 lg:h-[464px]">
        <div className="max-w-7xl m-auto">
          <div className="flex flex-col">
            <div className="mt-18 flex  flex-col justify-center items-center  space-y-10 ">
              <div className="lg:w-[376px] lg:h-[52px] w-[324px] h-[44px]  flex">
                <Image alt="" src={Logo} className="w-[376px] h-[52px]"></Image>
              </div>
              <div className="gap-x-4 flex ">
                <Link href="" className="text-yellow-500 lg:text-[12px] text-[16px]">
                  ABOUT US{" "}
                </Link>
                <Link href="" className="text-yellow-500 lg:text-[12px] text-[16px]">
                  OUR SERVICES{" "}
                </Link>
                <Link href="" className="text-yellow-500 lg:text-[12px] text-[16px]">
                  LINKS{" "}
                </Link>
              </div>
              <div className="flex gap-x-4 ">
                <Image alt="" src={icon1} className=""></Image>
                <Image alt="" src={icon2} className=""></Image>
                <Image alt="" src={icon3} className=""></Image>
              </div>
              
            </div>

            <div className="flex lg:flex-row flex-col lg:justify-between lg:mx-26 mx-6 text-gray-300 mt-10 text-center gap-y-4">
              <Link href="" className="lg:text-[17px] text-[12px]">
                Copyright © 2025. Designed By morempathy.digital
              </Link>
              <Link href="" className="lg:text-[17px] text-[12px]">Privacy Policy | Terms & Conditions</Link>
            </div>
            <div className="lg:mt-20 mt-16">
                <Image alt="" src={bigLogo} ></Image>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
