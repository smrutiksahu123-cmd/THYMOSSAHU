/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import "./style.css";

interface Props {
  className?: string | string[];
  solidBrowser: string;
}

export const SolidBrowser = ({
  className,
  solidBrowser = "/img/solid-33-browser-user.png",
}: Props): React.JSX.Element => {
  return (
    <img
      className={`solid-browser ${className}`}
      alt="Solid browser"
      src={solidBrowser}
    />
  );
};

SolidBrowser.propTypes = {
  solidBrowser: PropTypes.string,
};
