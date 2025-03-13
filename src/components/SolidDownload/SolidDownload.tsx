/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import "./style.css";

interface Props {
  className?: string | string[];
  solidDownload: string;
}

export const SolidDownload = ({
  className,
  solidDownload = "/img/solid-53-download.png",
}: Props): React.JSX.Element => {
  return (
    <img
      className={`solid-download ${className}`}
      alt="Solid download"
      src={solidDownload}
    />
  );
};

SolidDownload.propTypes = {
  solidDownload: PropTypes.string,
};
