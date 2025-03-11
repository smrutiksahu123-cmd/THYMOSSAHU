/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import "./style.css";

interface Props {
  className: any;
  solidMobile: string;
}

export const SolidMobileWrapper = ({
  className,
  solidMobile = "/static/img/solid-38-mobile-check.png",
}: Props): JSX.Element => {
  return (
    <img
      className={`solid-mobile-wrapper ${className}`}
      alt="Solid mobile"
      src={solidMobile}
    />
  );
};

SolidMobileWrapper.propTypes = {
  solidMobile: PropTypes.string,
};
