import React from "react";
import Image from "next/image";
import frame1 from "../../../public/workflow/frame1.png";

const Workflow = () => {
  return (
    <>
      <div className="w-full bg-white px-4">
        <div className="max-w-7xl mx-auto lg:py-8 py-2 lg:px-24 px-4">
          <h1 className="lg:text-[50px] text-[36px] font-bold lg:w-[831px] lg:h-[135px] w-[351px] h-[129px]">
            How We Work Together / Our Winning Workflow
          </h1>
          <div className="flex  lg:gap-x-12  gap-x-4 mb-8  lg:overflow-visible overflow-x-auto snap-center scroll-smooth snap-mandatory scrollbar-hide">
            <div className=" lg:w-[320px] lg:h-[332px] lg:min-w-[240px] min-w-[280px] w-[280px] h-[332px] px-2 pt-2 lg:mt-14 mt-10 mb-3 space-y-2 border border-transparent rounded-2xl hover:border hover:border-amber-500  hover:rounded-2xl transition duration-500">
              <Image
                src={frame1}
                alt=""
                className="lg:w-[180px] lg:h-[160px]"
              />
              <h2 className="font-bold pt-2 lg:text-[18px] text-[20px] ">
                Colabrative Workshops
              </h2>
              <p className="text-[16px] ">
                Aligning on goals, user needs, and challenges through active
                brainstorming.
              </p>
            </div>
            <div className=" lg:w-[320px] lg:h-[332px] lg:min-w-[240px] min-w-[280px] w-[280px] h-[332px] px-2 pt-2 lg:mt-14 mt-10 mb-3 space-y-2 border border-transparent rounded-2xl hover:border hover:border-amber-500  hover:rounded-2xl transition duration-500">
              <Image
                src={frame1}
                alt=""
                className="lg:w-[180px] lg:h-[160px]"
              />
              <h2 className="font-bold pt-2 lg:text-[18px] text-[20px] ">
                Colabrative Workshops
              </h2>
              <p className="text-[16px] ">
                Aligning on goals, user needs, and challenges through active
                brainstorming.
              </p>
            </div>
            <div className=" lg:w-[320px] lg:h-[332px] lg:min-w-[240px] min-w-[280px] w-[280px] h-[332px] px-2 pt-2 lg:mt-14 mt-10 mb-3 space-y-2 border border-transparent rounded-2xl hover:border hover:border-amber-500  hover:rounded-2xl transition duration-500">
              <Image
                src={frame1}
                alt=""
                className="lg:w-[180px] lg:h-[160px]"
              />
              <h2 className="font-bold pt-2 lg:text-[18px] text-[20px] ">
                Colabrative Workshops
              </h2>
              <p className="text-[16px] ">
                Aligning on goals, user needs, and challenges through active
                brainstorming.
              </p>
            </div>
            <div className=" lg:w-[320px] lg:h-[332px] lg:min-w-[240px] min-w-[280px] w-[280px] h-[332px] px-2 pt-2 lg:mt-14 mt-10 mb-3 space-y-2 border border-transparent rounded-2xl hover:border hover:border-amber-500  hover:rounded-2xl transition duration-500">
              <Image
                src={frame1}
                alt=""
                className="lg:w-[180px] lg:h-[160px]"
              />
              <h2 className="font-bold pt-2 lg:text-[18px] text-[20px] ">
                Colabrative Workshops
              </h2>
              <p className="text-[16px] ">
                Aligning on goals, user needs, and challenges through active
                brainstorming.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Workflow;
