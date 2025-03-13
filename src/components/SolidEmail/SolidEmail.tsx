/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import "./style.css";

interface Props {
  className?: string | string[];
  solidEmail: string;
}

export const SolidEmail = ({
  className,
  solidEmail = "/img/solid-34-email.png",
}: Props): React.JSX.Element => {
  return (
    <img
      className={`solid-email ${className}`}
      alt="Solid email"
      src={solidEmail}
    />
  );
};

SolidEmail.propTypes = {
  solidEmail: PropTypes.string,
};
