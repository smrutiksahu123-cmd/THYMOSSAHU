/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import "./style.css";

interface Props {
  className: any;
  solidRobot: string;
}

export const SolidRobot = ({
  className,
  solidRobot = "/static/img/solid-05-robot.png",
}: Props): JSX.Element => {
  return (
    <img
      className={`solid-robot ${className}`}
      alt="Solid robot"
      src={solidRobot}
    />
  );
};

SolidRobot.propTypes = {
  solidRobot: PropTypes.string,
};
