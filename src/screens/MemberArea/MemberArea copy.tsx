import React, { useState, useEffect } from "react";
import { FooterMain } from "../../components/FooterMain";
import { ThymosWhite } from "../../components/ThymosWhite";
import { TopNavNewBlack } from "../../components/TopNavNewBlack";
import { Solid22Menu } from "../../icons/Solid22Menu";
import { SolidArrowRightSm1 } from "../../icons/SolidArrowRightSm1";
import "./MemberArea.css";
import { SolidDownload } from "../../components/SolidDownload";
import { MonotoneEmail } from "../../icons/MonotoneEmail";
import { MonotoneEmail3 } from "../../icons/MonotoneEmail3";
import { signIn, signOutUser, onAuthStateChangedListener } from "../../utils/firebaseUtil";

export const MemberArea = (): React.JSX.Element => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // const [rememberMe, setRememberMe] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authToken, setAuthToken] = useState<string | null>(null);

  const isLocalhost = window.location.hostname === "localhost";

  const FRONTEND_URL = {
    local: "https://belai-frontend-619619078026.us-central1.run.app",
    production: "https://belai-frontend-619619078026.us-central1.run.app",
  };
  
  // const BACKEND_URL = {
  //   local: "http://localhost:3001",
  //   production: "https://belai-backend-619619078026.us-central1.run.app",
  // };
  
  const frontendBaseUrl = isLocalhost ? FRONTEND_URL.local : FRONTEND_URL.production;
  // const backendBaseUrl = isLocalhost ? BACKEND_URL.local : BACKEND_URL.production;


  const handleSignIn = async () => {
    try {
      await signIn(email, password);
      console.log("User successfully signed in.");
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error("Login failed:", error.message);
        alert(`Login failed: ${error.message}`);
      } else {
        console.error("Unknown error during sign in");
        alert("An unknown error occurred during sign-in.");
      }
    }
  }
  
  const handleSignOut = async () => {
    try {
      await signOutUser();
      console.log("User successfully signed out.");
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error("Sign out failed:", error.message);
        alert(`Sign out failed: ${error.message}`);
      } else {
        console.error("Unknown error during sign out");
        alert("An unknown error occurred during sign-out.");
      }
    }
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChangedListener(async (user) => {
      if (user) {
        const token = await user.getIdToken();
        console.log("token: "+token);
        localStorage.setItem("authToken", token);
        setAuthToken(token);
        setIsAuthenticated(true);
      } else {
        localStorage.removeItem("authToken");
        setIsAuthenticated(false);
        setAuthToken(null);
      }
    });
  
    return () => unsubscribe();
  }, []);
  

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === "iframeHeight") {
        const iframe = document.getElementById("react-app-frame");
        if (iframe) {
          iframe.style.height = `${event.data.height}px`;
        }
      }
    };
  
    window.addEventListener("message", handleMessage);
  
    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, []);
  
  
  return (
    <div className="member-area">
      <div className="homepage-desktop-wrapper">
        <div className="homepage-desktop">
          <div className="hero-section">
            <div className="overlap">
              <img className="BG" alt="Bg" src="/img/bg.png" />

              <TopNavNewBlack
                buttonIconFab={<Solid22Menu className="icon-instance-node" color="white" />}
                className="top-nav-new-black-instance"
                isMobile={false}
                override={<SolidArrowRightSm1 className="icon-instance-node" color="white" />}
                style="one"
              />

              {/* "Reversing Autoimmunity" Section */}
              {!isAuthenticated && (
              <div className="frame-wrapper">
                <div className="frame-28">
                  <div className="frame-29">
                    <div className="where-AI-meets-wrapper">
                      <div className="where-AI-meets">
                        Reversing Autoimmunity, Together
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              )}


              {isAuthenticated && authToken && (
                <div className="member-content">
                  <button onClick={handleSignOut} className="sign-out-button">
                    Sign Out
                  </button>

                  <div className="iframe-wrapper">
                  <iframe
                    id="react-app-frame"
                    src={`${frontendBaseUrl}/?token=${encodeURIComponent(authToken)}`}
                    style={{
                      width: "100%",
                      height: "100vh",
                      border: "none",
                      marginTop: "10px",
                      backgroundColor: "white",
                      overflow: "hidden",
                    }}
                    allow="camera; microphone"
                    scrolling="no"
                  />
                  </div>
                </div>
              )}

              {/* Sign-In Form Container */}

              {/* Sign-out Button (20% smaller & centered) */}
              {isAuthenticated && (<div className="button-container">
                <button className="sign-out-button" onClick={handleSignOut}>
                  <span>Sign Out</span>
                </button>
              </div>)}

              {!isAuthenticated && (              
              <div className="container">
                <div className="content-10">
                  <div className="frame-30">
                    <div className="sign-in-to">Sign In to Thymos</div>
                  </div>
                </div>

                <div className="content-11">
                  <div className="frame-31">
                    <div className="input-container">
                      {/* Email Input */}
                      <div className="input-text">
                        <label className="text-wrapper">Email Address</label>
                        <div className="input-box">
                          <MonotoneEmail className="icon" color="#313A34" />
                          <input
                            type="email"
                            className="input-field"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                          />
                        </div>
                      </div>

                      {/* Password Input */}
                      <div className="input-text">
                        <label className="text-wrapper">Password</label>
                        <div className="input-box">
                          <MonotoneEmail3 className="icon" />
                          <input
                            type="password"
                            className="input-field"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Checkbox + Remember Me */}
                    {/* <div className="remember-me-container">
                      <input
                        type="checkbox"
                        className="checkbox size-lg"
                        checked={rememberMe}
                        onChange={() => setRememberMe(!rememberMe)}
                      />
                      <span className="remember-text">Remember for 30 days</span>
                    </div> */}

                    {/* Sign-In Button (20% smaller & centered) */}
                    <div className="button-container">
                      <button className="sign-in-button" onClick={handleSignIn}>
                        <span>Sign In</span>
                      </button>
                    </div>

                    {/* Forgot Password */}
                    <div className="forgot-password">Forgot Password?</div>

                    {/* Align "Don't have an account?" and "Sign Up" in the same line */}
                    <div className="sign-up-container">
                      <span className="text-wrapper">Don’t have an account?</span>
                      <span className="sign-up-link">Sign Up</span>
                    </div>
                  </div>
                </div>
              </div>

              )}              
              {/* End of Sign-In Container */}


            </div>
          </div>

          {/* Footer */}
          <FooterMain
            button={<SolidDownload className="footer-icon" solidDownload="/img/monotone-arrow-right-sm.png" />}
            button1={<SolidDownload className="footer-icon" solidDownload="/img/monotone-arrow-right-sm.png" />}
            buttonTypePrimarySizeXlClassName="footer-main-6"
            buttonTypePrimarySizeXlClassNameOverride="footer-main-7"
            className="footer-main-instance"
            divClassName="footer-main-5"
            isMobile={false}
            ourMissionIsToClassName="footer-text"
            overlapGroupClassName="footer-main-2"
            override={<ThymosWhite className="footer-logo" />}
            rowClassName="footer-main-3"
            rowClassNameOverride="footer-main-4"
            socialMediaIconsCompanyFacebook="/img/social-media-icons-20.png"
            style="one"
            text="Reversing Autoimmunity, Together."
          />
        </div>
      </div>
    </div>
  );
};

export default MemberArea;
