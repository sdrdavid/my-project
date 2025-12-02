import React from "react";
import Image from "next/image";
import image1 from "../../../public/researchImg/image1.png";
import image2 from "../../../public/researchImg/elipse.png";
import { title } from "process";

const Research = () => {
  const Researchdata = [
    {
      title: "Heuristic Evaluation",
      content: "Expert usability review using best practices",
    },
    {
      title: "Usability Testing",
      content: "Real user feedback to optimise flows.",
    },
    {
      title: "Heuristic Evaluation",
      content: "Expert usability review using best practices",
    },
    {
      title: "Heuristic Evaluation",
      content: "Expert usability review using best practices",
    },
    {
      title: "Heuristic Evaluation",
      content: "Expert usability review using best practices",
    },
    {
      title: "Heuristic Evaluation",
      content: "Expert usability review using best practices",
    },
    {
      title: "Heuristic Evaluation",
      content: "Expert usability review using best practices",
    },
    {
      title: "Heuristic Evaluation",
      content: "Expert usability review using best practices",
    },
    {
      title: "Heuristic Evaluation",
      content: "Expert usability review using best practices",
    },
    {
      title: "Heuristic Evaluation",
      content: "Expert usability review using best practices",
    },
    {
      title: "Heuristic Evaluation",
      content: "Expert usability review using best practices",
    },
    {
      title: "Heuristic Evaluation",
      content: "Expert usability review using best practices",
    },
  ];

  return (
    <>
      <div className="bg-white ">
        <div className=" bg-black lg:py-4 py-4 items-start justify-start flex ">
          <div className="text-white  lg:text-5xl text-3xl lg:px-32 px-4 lg:pt-4 font-bold  flex   ">
            <p className="lg:w-[807px] lg:h-[67px]">
              {" "}
              Our Design & Research Methods{" "}
            </p>
          </div>
        </div>
        <div className="relative max-w-7xl mx-auto  lg:px-24  lg:py-2 flex  lg:flex-row flex-col gap-10">
          <div className=" items-center justify-center flex lg:mt-34 mt-8">
            <Image
              src={image1}
              alt=""
              className="lg:w-[464px] lg:h-[570px] w-[218px] h-[268px] object-cover"
            />
          </div>
          <div className="lg:h-[700px] h-[450px] overflow-y-auto scrollbar-hide ">
            {Researchdata.map((item, index) => (
              <div
                key={index}
                className="lg:mt-8 flex  bg-[#FFFEF4] lg:w-[600px] lg:h-[154px] w-[377px] h-[86px] lg:mx-6 mx-6 mb-2"
              >
                <div className="flex items-center  lg:px-6 px-4 ">
                  <Image
                    src={image2}
                    alt=""
                    className="w-[13px] h-[13px] lg:w-[24px] lg:h-[24px] "
                  />
                </div>
                <div className="  py-2 space-y-1 items-center lg:pt-10  pt-5">
                  <h1 className="lg:text-2xl text-[15.59px] tracking-wider font-bold">
                    {item.title}
                  </h1>
                  <h1 className="text-gray-600 lg:text-xl text-[11.13px]">
                    {item.content}
                  </h1>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Research;
