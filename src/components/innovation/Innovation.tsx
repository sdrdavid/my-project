import React from "react";
import Image from "next/image";
import icon1 from "../../../public/Innovation/icon1.png";
import icon2 from "../../../public/Innovation/icon2.png";
import icon3 from "../../../public/Innovation/icon3.png";
import Marquee from "react-fast-marquee";
import img1 from "../../../public/marquee/image1.png";
import img2 from "../../../public/marquee/image2.png";
import img3 from "../../../public/marquee/image3.png";
import img4 from "../../../public/marquee/image4.png";
import img5 from "../../../public/marquee/image5.png";
import img6 from "../../../public/marquee/image6.png";
import img7 from "../../../public/marquee/image7.png";
import img8 from "../../../public/marquee/image8.png";

const Innovation = () => {
  const innovItems = [
    {
      number: "01",
      title: "Startups",
      logo: icon1,
      description:
        "Launch market-ready solutions with agile design and rapid prototyping.",
    },
    {
      number: "02",
      title: "Mid–Sized Firms",
      logo: icon2,
      description:
        "Accelerate growth with scalable solutions driven by user insights.",
    },
    {
      number: "03",
      title: "Enterprises",
      logo: icon3,
      description:
        "Streamline innovation with strategic alignment and scalable execution.",
    },
  ];

  const marqueeImg = [img1, img2, img3, img4, img5, img6, img7, img8];

  return (
    <>
      <div className="px-4 py-10 bg-black w-full ">
        <div className="max-w-7xl mx-auto  lg:px-4">
          <div className="flex ">
            <h1 className="lg:text-5xl text-3xl text-white font-bold lg:px-20 px-4 mb-6 tracking-tight">
              Innovation for Every Ambition
            </h1>
          </div>
          <div className="grid lg:grid-cols-3 grid-cols-1 lg:gap-10 gap-4 lg:px-18 px-4  lg:py-16">
            {innovItems.map((item, index) => (
              <div
                key={index}
                className={`bg-white text-black rounded-lg lg:w-[364px] lg:h-[240px]   w-[351px] h-[231px] lg:px-6 px-8 lg:py-14  py-10 group shadow hover:shadow-lg border-b-4  hover:border-b-yellow-500 transition duration-400 ${
                  index === 1 ? "lg:mt-20" : ""
                }`}
              >
                <div className="text-5xl tracking-wider lg:mb-3 mb-4 font-bold group-hover:text-amber-300 transition duration-400">
                  {item.number}
                </div>
                <div className="flex gap-4 ">
                  <h3 className="font-bold lg:mb-3 mb-4">{item.title}</h3>
                  <Image
                    src={item.logo}
                    alt=""
                    className="mb-2 w-[30px] h-[29px]"
                  />
                </div>
                <p className="lg:mb-3 mb-4 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Marquee Slider Section  */}

      <div className="w-full bg-white py-8">
  <div className="max-w-7xl mx-auto px-4">
    <h1 className="text-black font-bold text-center text-4xl pt-6 mb-6">Tech Stack</h1>
    
    <Marquee pauseOnHover={true} speed={70}>
      <div className="flex gap-x-4 px-2">
        {marqueeImg.map((item, index) => (
          <div
            key={index}
            className="bg-[#F3F3F3] p-4 flex items-center justify-center rounded-sm lg:w-[145px] lg:h-[92px] w-[75px] h-[47px]"
          >
            <Image src={item} alt="" />
          </div>
        ))}
      </div>
    </Marquee>
  </div>
</div>

    </>
  );
};

export default Innovation;
