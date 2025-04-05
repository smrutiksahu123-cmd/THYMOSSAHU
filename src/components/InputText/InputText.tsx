/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import { MonotoneEmail } from "../../icons/MonotoneEmail";
import { Solid44Eye } from "../../icons/Solid44Eye";
import { SolidChevronDownSm } from "../../icons/SolidChevronDownSm";
import "./style.css";

interface Props {
  label: boolean;
  icon: "none" | "start-end" | "end" | "start";
  state: "destructive" | "disabled" | "active" | "default";
  className?: string | string[];
  text?: string;
  contentClassName?: string | string[];
  override: React.JSX.Element;
  text1?: string;
  monotoneEmailColor?: string;
  textClassName?: string | string[];
  icon1?: React.JSX.Element;
}

export const InputText = ({
  label,
  icon,
  state,
  className,
  text = "Email Address",
  contentClassName,
  override = <MonotoneEmail className="instance-node-2" color="#313A34" />,
  text1 = "Enter your email...",
  monotoneEmailColor = "#313A34",
  textClassName,
  icon1 = (
    <MonotoneEmail className="instance-node-2" color={monotoneEmailColor} />
  ),
}: Props): React.JSX.Element => {
  return (
    <div
      className={`input-text label-${label} ${icon} state-${state} ${className}`}
    >
      {label && (
        <>
          <div className="email-address">{text}</div>

          <div className={`content ${contentClassName}`}>
            <div className="content-2">
              {["end", "start-end"].includes(icon) && (
                <>
                  <div className="text">
                    {icon === "start-end" && (
                      <>
                        {override}
                        <div className="text-2">{text1}</div>
                      </>
                    )}

                    {icon === "end" && <>{text1}</>}
                  </div>

                  <Solid44Eye
                    className="instance-node-2"
                    color={state === "disabled" ? "#E3E4E3" : "#C5C8C6"}
                  />
                </>
              )}

              {["none", "start"].includes(icon) && (
                <div className="text-3">
                  {icon === "start" && (
                    <>
                      <MonotoneEmail
                        className="instance-node-2"
                        color={state === "disabled" ? "#C5C8C6" : "#313A34"}
                      />
                      <div className="text-4">{text1}</div>
                    </>
                  )}

                  {icon === "none" && <>{text1}</>}
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {!label && (
        <div className="content-3">
          {icon === "start-end" && (
            <>
              <div className="text-5">
                <MonotoneEmail
                  className="instance-node-2"
                  color={state === "disabled" ? "#C5C8C6" : "#313A34"}
                />
                <div className="text-6">{text1}</div>
              </div>

              <SolidChevronDownSm
                className="instance-node-2"
                color={state === "disabled" ? "#C5C8C6" : "#313A34"}
              />
            </>
          )}

          {["none", "start"].includes(icon) && (
            <div className="text-7">
              {icon === "start" && (
                <>
                  {icon1}
                  <div className={`text-8 ${textClassName}`}>{text1}</div>
                </>
              )}

              {icon === "none" && <>{text1}</>}
            </div>
          )}

          {icon === "end" && (
            <>
              <div className="text-9">{text1}</div>

              <Solid44Eye
                className="instance-node-2"
                color={state === "disabled" ? "#E3E4E3" : "#C5C8C6"}
              />
            </>
          )}
        </div>
      )}
    </div>
  );
};

InputText.propTypes = {
  label: PropTypes.bool,
  icon: PropTypes.oneOf(["none", "start-end", "end", "start"]),
  state: PropTypes.oneOf(["destructive", "disabled", "active", "default"]),
  text: PropTypes.string,
  text1: PropTypes.string,
  monotoneEmailColor: PropTypes.string,
};
