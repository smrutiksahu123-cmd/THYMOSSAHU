/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import "./style.css";

interface Props {
  className: any;
  solidStethoscope: string;
}

export const SolidStethoscope = ({
  className,
  solidStethoscope = "/static/img/solid-35-stethoscope-36.png",
}: Props): JSX.Element => {
  return (
    <img
      className={`solid-stethoscope ${className}`}
      alt="Solid stethoscope"
      src={solidStethoscope}
    />
  );
};

SolidStethoscope.propTypes = {
  solidStethoscope: PropTypes.string,
};
