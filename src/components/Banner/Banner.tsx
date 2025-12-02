"use client";

import React, { useEffect, useRef, useState } from "react";
import { MdOutlinePlayArrow } from "react-icons/md";

const Banner = () => {
  const texts = ["Design Infused", "Intelligence overloaded"];
  const [textIndex, settextIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const playref = useRef<HTMLVideoElement>(null);

  const videoclick = () => {
    if (playref.current) {
      if (isPlaying) {
        playref.current.pause();
      } else {
        playref.current.play();
      }
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      settextIndex((prev) => (prev === texts.length - 1 ? 0 : prev + 1));
    }, 1000);
    return () => clearInterval(timer);
  });

  return (
    <>
      <div className="max-7-xl mx-auto text-center justify-center ">
        <div className="lg:mt-16 md:mt-10    lg:space-y-7 md:space-y-6 space-y-5">
          <div className="space">
            <h1 className="font-bold lg:text-6xl  md:text-5xl text-[48px]">
              Empathy first
            </h1>
            <h1
              key={textIndex}
              className="font-bold lg:text-6xl  md:text-5xl text-[35px]  "
            >
              {texts[textIndex]}
            </h1>
          </div>

          <p className=" lg:max-w-[844px] md:max-w-3xl max-w-xl px-10 mx-auto text-center lg:font-medium leading-loose  font-medium lg:text-lg text-base tracking-wide ">
            Transform ideas into user-friendly digital products with a blend of
            human-centered AI design and intuitive interfaces, delivered in just
            4-8 weeks - tailored for ambitious startups, scaling businesses, and
            industry-leading enterprises.
          </p>
          <button className="bg-[#FFE500] text-base font-bold rounded-xl text-center lg:px-8 lg:p-3 md:px-6 md:p-2 px-8 p-2">
            DISCOVER MORE
          </button>
        </div>
      </div>

      <div className="lg:max-w-7xl  mx-auto mt-10 flex flex-col justify-center items-center mb-10 space-y-4">
        <div className="relative justify-center items-center text-center flex lg:mx-20  sm:px-4 px-4">
          <video
            ref={playref}
            muted
            loop
           onClick={videoclick}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            src="/dummyvid.mp4"
            className="lg:w-[1144px] lg:h-[630px]  md:w-[700px] md:h-[500px] w-[352px] h-[194px]  lg:ml-4 "
          ></video>

         
            <div className={`absolute inset-0  flex items-center justify-center rounded-full ${isPlaying ? "hidden" :""}`}>
              <MdOutlinePlayArrow
                className="lg:text-7xl  md:text-6xl text-4xl   rounded-4xl  "
                onClick={videoclick}
              />
            </div>
        
        </div>

        <div className="lg:max-w-4xl sm:max-w-2xl text-start items-center mx-auto lg:mt-6">
          <p className="lg:text-xl text-lg lg:leading-[32px]  leading-[30px] lg:px-2 px-10">
            In a world where technology often overwhelms, morempathy.digital
            makes it effortlessly intuitive. We use design thinking, AI-powered
            UX design, and research insights to simplify complexity and create
            user-friendly experiences. Whether startup or enterprise, our
            designs grow with your business, making technology feel natural and
            engaging.
          </p>
        </div>
      </div>
    </>
  );
};

export default Banner;
