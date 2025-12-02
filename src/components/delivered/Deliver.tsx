import React from "react";
import Image from "next/image";
import card1 from "../../../public/delivered/Card1.png";
import card2 from "../../../public/delivered/Card2.png";
import card3 from "../../../public/delivered/Card3.png";
import card4 from "../../../public/delivered/Card4.png";
import card5 from "../../../public/delivered/Card5.png";
import card6 from "../../../public/delivered/Card6.png";

const Deliver = () => {
  const cardItems = [
    {
      image: card1,
      title: "User Stories & Business Workflows",
      description:
        "Tailored user stories and workflows that align product development with business objectives.",
    },
    {
      image: card2,
      title: "User Stories & Business Workflows",
      description:
        "Tailored user stories and workflows that align product development with business objectives.",
    },
    {
      image: card3,
      title: "User Stories & Business Workflows",
      description:
        "Tailored user stories and workflows that align product development with business objectives.",
    },
    {
      image: card4,
      title: "User Stories & Business Workflows",
      description:
        "Tailored user stories and workflows that align product development with business objectives.",
    },
    {
      image: card5,
      title: "User Stories & Business Workflows",
      description:
        "Tailored user stories and workflows that align product development with business objectives.",
    },
    {
      image: card6,
      title: "User Stories & Business Workflows",
      description:
        "Tailored user stories and workflows that align product development with business objectives.",
    },
  ];

  return (
    <>
      <div className="w-full bg-white py-6">
        <div className="max-w-7xl mx-auto lg:px-6 px-4 mb-6 pt-6">
          <div className="lg:px-18  px-4">
            <h1 className="lg:text-[50px] text-[36px] text-4xl  font-bold lg:mb-3 mb-2">
              What you get from us ?{" "}
            </h1>
            <p className="tracking-wider lg:text-[20px]">
              We deliver the essential assets to take your project from concept
              to execution, ensuring seamless development and growth.
            </p>
          </div>
          <div className=" grid lg:grid-cols-3  grid-cols-2   lg:py-8  py-4 lg:px-30 px-4 lg:gap-y-8 lg:gap-x-8 gap-y-4">
            {cardItems.map((item, index) => (
              <div
                key={index}
                className="relative lg:rounded-lg rounded-sm overflow-hidden lg:w-[320px] lg:h-[362px] w-[167px] h-[180px] group "
              >
                <Image
                  src={item.image}
                  alt=""
                  className="w-full h-full object-cover "
                />
                <div className="absolute  inset-0 bg-black/50  flex flex-col  justify-center  group-hover:bg-amber-100  text-white group-hover:text-black lg:px-6 px-3 transition duration-500 lg:gap-y-3">
                  <h1 className="lg:text-4xl text-2xl font-bold lg:mb-4 mb-2 tracking-wider text-yellow-300">
                    0{index + 1}
                  </h1>
                  <h1 className="lg:text-xl text-[10px] font-bold  lg:mb-6 mb-4 ">
                    {item.title}
                  </h1>
                  <p className="lg:text-base text-[8px]">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Deliver;
