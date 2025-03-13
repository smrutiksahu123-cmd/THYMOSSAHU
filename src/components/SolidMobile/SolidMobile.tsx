/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import "./style.css";

interface Props {
  className?: string | string[];
  solidMobile: string;
}

export const SolidMobile = ({
  className,
  solidMobile = "/img/solid-25-mobile-phone.png",
}: Props): React.JSX.Element => {
  return (
    <img
      className={`solid-mobile ${className}`}
      alt="Solid mobile"
      src={solidMobile}
    />
  );
};

SolidMobile.propTypes = {
  solidMobile: PropTypes.string,
};
