import { error } from "console";
import React from "react";

type value = {
  name: string;
  email: string;
  number: string;
  paragraph: string;
};

export default function Validate(values: value): Partial<value> {
  let errors: Partial<value> = {};

  if (!values.name.trim()) {
    errors.name = "* username required";
  } else if (!/^[A-Za-z]+$/.test(values.name)) {
    errors.name = "* Name should contain only letters.";
  }

  if (!values.email.trim()) {
    errors.email = "* Email required";
  } else if (!/^[a-z]+@[a-z]+\.[a-z]+$/.test(values.email)) {
    errors.email = "Invalid Email address";
  }

  if (!values.number.trim()) {
    errors.number = "* Number required";
  } else if (!/^[6-9]\d{9}$/.test(values.number)) {
    errors.number = "Invalid Number";
  }

  if (!values.paragraph.trim()) {
    errors.paragraph = "Message required";
  } else if (values.paragraph.trim().length < 10) {
    errors.paragraph = "Message must be  atleast 10 characters ";
  }

  return errors;
}
