/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import { Logomark } from "../Logomark";
import "./style.css";

interface Props {
  className?: string | string[];
  hasOsler?: boolean;
  logomarkLogoPillowLogoPillowClassName?: string | string[];
  logomarkLogoPillowLogoPillowClassNameOverride?: string | string[];
  logomarkLogoPillowDivClassName?: string | string[];
  logomarkLogoPillowDivClassNameOverride?: string | string[];
  logomarkLogomarkClassName?: string | string[];
  oslerClassName?: string | string[];
  osler?: string;
}

export const LogoHorizontal = ({
  className,
  hasOsler = true,
  logomarkLogoPillowLogoPillowClassName,
  logomarkLogoPillowLogoPillowClassNameOverride,
  logomarkLogoPillowDivClassName,
  logomarkLogoPillowDivClassNameOverride,
  logomarkLogomarkClassName,
  oslerClassName,
  osler = "/img/osler-6.png",
}: Props): React.JSX.Element => {
  return (
    <div className={`logo-horizontal ${className}`}>
      <Logomark
        className={logomarkLogomarkClassName}
        logoPillowDivClassName={logomarkLogoPillowLogoPillowClassName}
        logoPillowDivClassNameOverride={
          logomarkLogoPillowLogoPillowClassNameOverride
        }
        logoPillowLogoPillowClassName={logomarkLogoPillowDivClassName}
        logoPillowLogoPillowClassNameOverride={
          logomarkLogoPillowDivClassNameOverride
        }
      />

      {hasOsler && (
        <img className={`osler ${oslerClassName}`} alt="Osler" src={osler} />
      )}
    </div>
  );
};

LogoHorizontal.propTypes = {
  hasOsler: PropTypes.bool,
  osler: PropTypes.string,
};
