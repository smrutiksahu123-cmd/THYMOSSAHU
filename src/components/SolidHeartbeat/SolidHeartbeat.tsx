/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import "./style.css";

interface Props {
  className: any;
  solidHeartbeat: string;
}

export const SolidHeartbeat = ({
  className,
  solidHeartbeat = "/static/img/solid-79-heartbeat.png",
}: Props): JSX.Element => {
  return (
    <img
      className={`solid-heartbeat ${className}`}
      alt="Solid heartbeat"
      src={solidHeartbeat}
    />
  );
};

SolidHeartbeat.propTypes = {
  solidHeartbeat: PropTypes.string,
};
