/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import "./style.css";

interface Props {
  className?: string | string[];
  screen: string;
}

export const Screen = ({
  className,
  screen = "/img/screen.png",
}: Props): React.JSX.Element => {
  return <img className={`screen ${className}`} alt="Screen" src={screen} />;
};

Screen.propTypes = {
  screen: PropTypes.string,
};
