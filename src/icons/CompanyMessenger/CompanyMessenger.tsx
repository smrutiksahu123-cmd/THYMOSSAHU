/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import React from "react";

interface Props {
  className?: string | string[];
}

export const CompanyMessenger = ({ className }: Props): React.JSX.Element => {
  return (
    <svg
      className={`company-messenger ${className}`}
      fill="none"
      height="24"
      viewBox="0 0 25 24"
      width="25"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        className="path-2"
        clipRule="evenodd"
        d="M3.5 11.73C3.5 6.71376 7.43003 3 12.5 3C17.57 3 21.5 6.71376 21.5 11.73C21.5 16.7462 17.57 20.46 12.5 20.46C11.5893 20.46 10.7157 20.3398 9.89477 20.114C9.7352 20.0701 9.56551 20.0825 9.41408 20.1493L7.62771 20.9379C7.16043 21.1442 6.63295 20.8119 6.61729 20.3012L6.56828 18.7003C6.56225 18.503 6.47351 18.3187 6.3265 18.1871C4.57532 16.6211 3.5 14.3538 3.5 11.73ZM9.73929 10.0887L7.09554 14.283C6.84183 14.6856 7.33661 15.1392 7.71564 14.8515L10.5555 12.6963C10.7476 12.5505 11.013 12.5497 11.2059 12.6944L13.3087 14.2715C13.9396 14.7447 14.8402 14.5786 15.2608 13.9113L17.9045 9.71695C18.1582 9.31442 17.6634 8.86082 17.2843 9.14846L14.4445 11.3037C14.2524 11.4495 13.987 11.4503 13.7941 11.3055L11.6914 9.72851C11.0604 9.25529 10.1598 9.42143 9.73929 10.0887Z"
        fill="#313A34"
        fillRule="evenodd"
      />
    </svg>
  );
};
