"use client";

import React from "react";
import { useFormik } from "formik";
import * as Yup from "Yup";
import { json } from "stream/consumers";

type FormValues = {
  name: string;
  email: string;
  number: string;
  message: string;
};

const formSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  email: Yup.string()
    .email("Please enter the valid email")
    .required("This  field is required"),
  number: Yup.number().positive().integer().required("This fied is required"),
  message: Yup.string().required("Message is required"),
});

const Form1 = () => {
  const formik = useFormik<FormValues>({
    initialValues: {
      name: "",
      email: "",
      number: "",
      message: "",
    },

    validationSchema: formSchema,
    onSubmit: (values, actions) => {
      console.log("Form Submited", values);
      localStorage.setItem("formData", JSON.stringify(values))
      actions.resetForm();
      alert("Your Details saved Succesfully !")
    },
  });

  console.log(formik);
  console.log(formik.errors);

  return (
    <div  className="w-full bg-white mt-10 lg:mb-36 mb-60">
      <div className="max-w-7xl mx-auto px-6 lg:py-8 py-2">
        <div className="flex lg:flex-row flex-col justify-between">
          {/* Left Section */}
          <div className="lg:w-1/2 lg:px-20 px-6 lg:py-12 py-4">
            <h1 className="lg:text-[50px] text-[36px] font-bold">
              Questions? Ideas? Let’s Connect!
            </h1>
            <p className="lg:text-[20px]">
              If you're looking to collaborate or need more  details, drop us a
              message and we’ll connect with you.
            </p>
            <p className="text-[16px]">
              Reach out, and let’s build a plan that delivers measurable impact.
            </p>
          </div>

          <div className="w-1/2 flex flex-col">
            <form
              className="space-y-6 mx-2 w-[352px] h-auto lg:w-[567px]"
              onSubmit={formik.handleSubmit}
            >
              <div>
                <input
                  type="text"
                  name="name"
                  id="name"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.name}
                  className="px-4 py-4 bg-[#F6F6F6] lg:w-[567px] w-[352px] rounded-lg outline-none placeholder:text-black "
                  placeholder="Name"
                />
                {formik.errors.name && formik.touched.name && (
                  <p className="text-red-600 text-[14px] p-2">
                    {formik.errors.name}
                  </p>
                )}
              </div>

              <div className="flex lg:flex-row flex-col lg:gap-x-5 gap-y-6">
                <div className="flex flex-col">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.email}
                    className="px-4 py-4 bg-[#F6F6F6] rounded-lg lg:w-[273px] w-[352px] outline-none placeholder:text-black"
                    placeholder="Email"
                  />
                  {formik.errors.email && formik.touched.email && (
                    <p className="text-red-600 text-[14px] p-2">
                      {formik.errors.email}
                    </p>
                  )}
                </div>
                <div className="flex flex-col">
                  <input
                    type="number"
                    id="number"
                    name="number"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.number}
                    className="px-4 py-4 bg-[#F6F6F6] rounded-lg lg:w-[273px] w-[352px] outline-none placeholder:text-black"
                    placeholder="Phone number"
                  />
                  {formik.errors.number && formik.touched.number && (
                    <p className="text-red-600 text-[14px] p-2">
                      {formik.errors.number}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <textarea
                  name="message"
                  id="message"
                  value={formik.values.message}
                  onBlur={formik.handleBlur}
                  onChange={formik.handleChange}
                  placeholder="Write your message here."
                  className="px-4 py-4 bg-[#F6F6F6] lg:w-[567px] w-[352px] h-[190px] rounded-lg outline-none placeholder:text-black"
                ></textarea>
                {formik.errors.message && formik.touched.message && (
                  <p className="text-red-600 text-[14px] p-2">
                    {formik.errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-row lg:justify-end justify-between items-end lg:space-x-8 space-x-6 mt-4 lg:px-10 lg:mx-0 mx-6">
                <button
                  className="border text-[16px] lg:px-4 px-10 py-4 w-[163px] h-[56px] rounded-lg"
                  type="button"
                >
                  CANCEL
                </button>
                <button
                  className="border text-[16px] lg:px-4 px-10 py-4 w-[163px] h-[56px] rounded-lg bg-[#FFE500]"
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
  );
};

export default Form1;
