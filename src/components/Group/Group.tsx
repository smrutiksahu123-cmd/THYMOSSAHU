/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import React from "react";
import "./style.css";

interface Props {
  className?: string | string[];
  overlapGroupClassName?: string | string[];
}

export const Group = ({
  className,
  overlapGroupClassName,
}: Props): React.JSX.Element => {
  return (
    <div className={`group ${className}`}>
      <div className="mock-up">
        <div className="overlap">
          <img className="frame" alt="Frame" src="/img/frame-0.png"/>

          <div className="telehealth-consult">
            <div className={`overlap-group ${overlapGroupClassName}`}>
              <div className="john-wrapper">
                <div className="john">
                <img className="frame" alt="Frame" src="/img/frame-0.png"/>

                </div>
              </div>

              <div className="dr-gray-thymos-wrapper">
                <p className="dr-gray-thymos">
                  <span className="text-wrapper">
                    Dr. Gray           (Thymos Health)
                    <br />
                  </span>

                </p>
              </div>
            </div>
          </div>

          <img className="dynamic-island" alt="Dynamic island" src="/img/dynamic-island-0.png" />
        </div>
      </div>
    </div>
  );
};
