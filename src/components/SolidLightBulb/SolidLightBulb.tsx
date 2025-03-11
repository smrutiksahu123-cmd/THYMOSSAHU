/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import "./style.css";

interface Props {
  className: any;
  solidLightBulb: string;
}

export const SolidLightBulb = ({
  className,
  solidLightBulb = "/static/img/solid-12-light-bulb.png",
}: Props): JSX.Element => {
  return (
    <img
      className={`solid-light-bulb ${className}`}
      alt="Solid light bulb"
      src={solidLightBulb}
    />
  );
};

SolidLightBulb.propTypes = {
  solidLightBulb: PropTypes.string,
};
