import React from "react";
import Image from "next/image";
import brandimg from "../../../public/servicesSec/brand identity.png";
import brandimg2 from "../../../public/servicesSec/brand2.png";

const Services = () => {
  return (
    <>
      <section className="bg-blue-300 py-12 w-full ">
        <div className=" max-w-7xl mx-auto lg:px-22 px-2 mr-6">
          <div className="relative flex lg:flex-row flex-col  items-center gap-6">
            <div className="flex-1 ">
              <h1 className="lg:text-5xl  text-2xl font-bold">
                Design Discovery Services
              </h1>
              <div className="flex lg:flex-row flex-col lg:mt-12 lg:gap-6 gap-2">
                <div className=" lg:space-y-8 lg:w-[380px] ">
                  <p className=" lg:text-lg  text-sm font-normal text-start max-w-xs">
                    Short-to-mid-term sprints that uncover user needs, identify
                    friction points, and lay the foundation for smart, scalable
                    design.
                  </p>
                  <button className="hidden lg:inline-block border-b-1 border-b-blue-600 lg:pt-28 text-sm">
                    Discover More
                  </button>
                </div>
                <div className="space-y-2 lg:w-[329px] h-[298px]">
                  <ul className=" list-disc list-inside space-y-2 lg:text-0 ">
                    <li className=" lg:text-base text-sm">
                      Research & Diagnostics
                    </li>
                    <li className=" lg:text-base text-sm">Usability Testing</li>
                    <li className=" lg:text-base text-sm">Accessblity Audit</li>
                    <li className=" lg:text-base text-sm">
                      Empathy & Affinity Mapping{" "}
                    </li>
                    <li className=" lg:text-base text-sm">
                      Journey & Flow Mapping
                    </li>
                    <li className=" lg:text-base text-sm">
                      {" "}
                      AI Driven design discovery Point
                    </li>
                    <li className=" lg:text-base text-sm">
                      Strateic Roadmapping
                    </li>
                    <li className=" lg:text-base text-sm">
                      Microcopy & Content strategy
                    </li>
                    <li className=" lg:text-base text-sm">
                      Design sprints & innovation Workshops
                    </li>
                  </ul>
                  <button className=" lg:hidden border-b-1 border-b-blue-700 text-xs pt-6">
                    Discover More
                  </button>
                </div>
              </div>
            </div>
            <div className="hover:scale-110 transform transition duration-500">
              <Image
                src={brandimg}
                alt=""
                className="lg:w-[380px] lg:h-[352px] w-[249px] h-[247px]"
              />
            </div>
          </div>
        </div>
      </section>



      {/* Section 2 */}



      <section className="bg-cyan-900 py-12 w-full  ">
        <div className=" max-w-7xl mx-auto lg:px-22 px-2 mr-6">
          <div className="relative flex lg:flex-row flex-col  items-center gap-6">
            <div className="flex-1 ">
              <h1 className="lg:text-5xl text-white text-2xl font-bold">
              Premium Retainer Services
              </h1>
              <div className="flex lg:flex-row flex-col lg:mt-12 lg:gap-6 gap-2">
                <div className=" lg:space-y-8 lg:w-[380px] ">
                  <p className=" lg:text-lg text-white text-sm font-normal text-start max-w-xs">
                    Short-to-mid-term sprints that uncover user needs, identify
                    friction points, and lay the foundation for smart, scalable
                    design.
                  </p>
                  <button className="hidden lg:inline-block border-b-1 text-white border-b-yellow-300 lg:pt-28 text-sm">
                    Explore More
                  </button>
                </div>
                <div className="space-y-2">
                  <ul className=" list-disc list-inside text-white space-y-2 lg:text-0 ">
                    <li className=" lg:text-base text-sm">
                      Research & Diagnostics
                    </li>
                    <li className=" lg:text-base text-sm">Usability Testing</li>
                    <li className=" lg:text-base text-sm">Accessblity Audit</li>
                    <li className=" lg:text-base text-sm">
                      Empathy & Affinity Mapping{" "}
                    </li>
                    <li className=" lg:text-base text-sm">
                      Journey & Flow Mapping
                    </li>
                    <li className=" lg:text-base text-sm">
                      {" "}
                      AI Driven design discovery Point
                    </li>
                    <li className=" lg:text-base text-sm">
                      Strateic Roadmapping
                    </li>
                    <li className=" lg:text-base text-sm">
                      Microcopy & Content strategy
                    </li>
                    <li className=" lg:text-base text-sm">
                      Design sprints & innovation Workshops
                    </li>
                  </ul>
                  <button className=" lg:hidden border-b-1 border-b-blue-700 text-xs pt-6">
                    Discover More
                  </button>
                </div>
              </div>
            </div>
            <div className="hover:scale-110 transform transition duration-500">
              <Image
                src={brandimg2}
                alt=""
                className="lg:w-[380px] lg:h-[352px] w-[249px] h-[247px]"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
