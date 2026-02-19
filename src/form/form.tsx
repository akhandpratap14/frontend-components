import { Component, useState } from "react";
import Basic from "./components/basic";
import Interest from "./components/interest";
import Theme from "./components/theme";

function Form() {
  const [activeComponent, SetActiveComponent] = useState(0);
  const config = [
    {
      title: "basic",
      component: <Basic />,
      validate() {},
    },
    {
      title: "interest",
      component: <Interest />,
      validate() {},
    },
    {
      title: "basic",
      component: <Theme />,
      validate() {},
    },
  ];

  const currentComponent = config[activeComponent].component;

  return <div></div>;
}

export default Form;
