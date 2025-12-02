import axios from "axios";
import React, { useState } from "react";

type Value = {
  name: string;
  email: string;
  number: string;
  paragraph: string;
};

export const useForm = (Validate: (values: Value) => Partial<Value>) => {
  const [values, setValues] = useState({
    name: "",
    email: "",
    number: "",
    paragraph: "",
  });

  const [errors, setErrors] = useState<Partial<Value>>({});

  const handlechange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { value, name } = event.target;
    setValues((prevvalue) => {
      return {
        ...prevvalue,
        [name]: value,
      };
    });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrors(Validate(values));
    console.log(values);

    try {
      const respose = await axios.post(
        "http://doodlebluelive.com:2057/api/inquiries/add",
        {
          name: values.name,
          email: values.email,
          phone: values.number,
          message: values.paragraph,
        }
      );
      console.log(respose.data);
    } catch (err) {
      console.log(err);
    }
  };

  return { handlechange, values, handleSubmit, errors };
};
