/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import { SolidHeartbeat } from "../SolidHeartbeat";
import "./style.css";

interface Props {
  isMobile: boolean;
  className: any;
  text: string;
  text1: string;
  override: JSX.Element;
  text2: string;
}

export const PlatformStatistics = ({
  isMobile,
  className,
  text = "99,5",
  text1 = "%",
  override = (
    <SolidHeartbeat
      className="solid-79-heartbeat"
      solidHeartbeat="/static/img/solid-heartbeat.png"
    />
  ),
  text2 = "Diagnosis Accuracy",
}: Props): JSX.Element => {
  return (
    <div className={`platform-statistics is-mobile-0-${isMobile} ${className}`}>
      <div className="content-3">
        <p className="element">
          <span className="text-wrapper-7">{text}</span>

          <span className="text-wrapper-8">{text1}</span>
        </p>

        <div className="frame-7">
          {override}
          <div className="diagnosis-accuracy">{text2}</div>
        </div>
      </div>
    </div>
  );
};

PlatformStatistics.propTypes = {
  isMobile: PropTypes.bool,
  text: PropTypes.string,
  text1: PropTypes.string,
  text2: PropTypes.string,
};
