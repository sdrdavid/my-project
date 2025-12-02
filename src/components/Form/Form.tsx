"use client";

import React from "react";
import { useForm } from "@/hooks/useForm";
import Validate from "@/utils/Validate";
import axios from "axios";

const Form = () => {
  const { handlechange, values, handleSubmit, errors } = useForm(Validate);

  return (
    <>
      <div className="w-full bg-white mt-10 lg:mb-36 mb-60">
        <div className="max-w-7xl  mx-auto px-6 lg:py-8 py-2">
          <div className="flex lg:flex-row flex-col  justify-between   ">
            <div className="lg:w-1/2 lg:px-20 px-6  lg:py-12 py-4">
              <h1 className="lg:text-[50px] text-[36px] font-bold">
                Questions? Ideas? Let’s Connect!
              </h1>
              <p className="lg:text-[20px] ">
                If you're looking to collaborate or need more details, drop us a
                message and we’ll connect with you.
              </p>
              <p className="text-[16px]">
                Reach out, and let’s build a plan that delivers measurable
                impact.
              </p>
            </div>
            <div className="w-1/2 flex flex-col">
              <form
                action=""
                onSubmit={handleSubmit}
                className="space-y-6 mx-2 w-[352px] h-[454px] lg:w-[567px] lg:h-[366px] "
              >
                <div>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    value={values.name}
                    className=" px-4 py-4 bg-[#F6F6F6] lg:w-[567px] w-[352px] rounded-lg outline-none placeholder:text-black "
                    placeholder="Name"
                    onChange={handlechange}
                  />
                  {!values.name ? (
                    <p className="text-red-600 text-[14px] p-2">
                      Enter your Name
                    </p>
                  ) : !/^[A-Za-z]+$/.test(values.name) ? (
                    <p className="text-red-600 text-[14px] p-2">
                      Only letters are allowed (no numbers or symbols)
                    </p>
                  ) : null}
                  {/* {errors.name && <p className="text-red-600 text-[14px] p-2">{errors.name}</p>} */}
                </div>
                <div className="flex lg:flex-row flex-col lg:gap-x-5 gap-y-6">
                  <div className="flex flex-col">
                    <input
                      type="email"
                      id="Email"
                      name="email"
                      value={values.email}
                      className="  px-4 py-4 bg-[#F6F6F6] rounded-lg lg:w-[273px] outline-none w-[352px] placeholder:text-black "
                      placeholder="Email"
                      onChange={handlechange}
                    />
                    {!values.email ? (
                      <p className="text-red-600 text-[14px] p-2">
                        Enter your Email
                      </p>
                    ) : !/^[A-Za-z0-9@.]+$/.test(values.email) ? (
                      <p className="text-red-600 text-[14px] p-2">
                        Only letters are allowed (no numbers or symbols)
                      </p>
                    ) : null}
                    {/* {errors.email && (
                      <p className="text-red-600 text-[14px] p-2">
                        {errors.email}
                      </p>
                    )} */}
                  </div>
                  <div className="flex flex-col">
                    <input
                      type="number"
                      id="Number"
                      name="number"
                      value={values.number}
                      className=" border-gray-600 px-4 py-4 bg-[#F6F6F6] rounded-lg lg:w-[273px] w-[352px] outline-none placeholder:text-black "
                      placeholder="Phone number"
                      onChange={handlechange}
                    />
                    {!values.number ? (
                      <p className="text-red-600 text-[14px] p-2">
                        Enter your Number
                      </p>
                    ) :  !/^[6-9]\d{9}$/.test(values.number.trim()) ? (<p  className="text-red-600 text-[14px] p-2"> Invalid Numbers</p>) : null} 
                    {/* {errors.number && (
                      <p className="text-red-600 text-[14px] p-2">
                        {errors.number}
                      </p>
                    )} */}
                  </div>
                </div>
                <div>
                  <textarea
                    name="paragraph"
                    id="paragraph"
                    value={values.paragraph}
                    placeholder="write your message here."
                    onChange={handlechange}
                    className="border-gray-600 px-4 py-4 bg-[#F6F6F6]  lg:w-[567px] w-[352px] h-[190px] rounded-lg outline-none placeholder:text-black"
                  ></textarea>
                  {!values.paragraph ? (
                    <p className="text-red-600 text-[14px] p-2">
                      Enter your Content
                    </p>
                  ) : !/^[A-Za-z]+$/.test(values.paragraph) ? (
                    <p className="text-red-600 text-[14px] p-2">
                      Message must be  atleast 10 characters
                    </p>
                  ) : null}
                  {/* {errors.paragraph && (
                    <p className="text-red-600 text-[14px] p-2">
                      {errors.paragraph}
                    </p>
                  )} */}
                </div>
                <div className="flex flex-row lg:justify-end justify-between lg:items-end lg:space-x-8 space-x-6 mt-4 lg:px-10 lg:mx-0 mx-6">
                  <button
                    className="border text-[16px] lg:px-4  px-10 py-4    lg:w-[163px] lg:h-[56px]  w-[163px] h-[56px] rounded-lg"
                    type="submit"
                  >
                    CANCEL
                  </button>
                  <button
                    className="border text-[16px]  lg:px-4  px-10 py-4 lg:w-[163px] lg:h-[56px] w-[163px] h-[56px] rounded-lg bg-[#FFE500]"
                    type="submit"
                  >
                    SUBMIT
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Form;
