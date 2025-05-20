import React, { useState, useEffect } from "react";
import { Navbar } from "../../components/Navbar/Navbar";
import { Footer } from "../../components/Footer/Footer";
import {
  signIn,
  signUp,
  signOutUser,
  onAuthStateChangedListener,
} from "../../utils/firebaseUtil";
import "./MemberArea.css";

const MemberArea = (): React.JSX.Element => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authToken, setAuthToken] = useState<string | null>(null);

  const isLocalhost = window.location.hostname === "localhost";

  const FRONTEND_URL = {
    local: "https://belai-frontend-619619078026.us-central1.run.app",
    production: "https://belai-frontend-619619078026.us-central1.run.app",
  };

  const frontendBaseUrl = isLocalhost ? FRONTEND_URL.local : FRONTEND_URL.production;

  useEffect(() => {
    const unsubscribe = onAuthStateChangedListener(async (user) => {
      if (user) {
        const token = await user.getIdToken();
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
        const iframe = document.getElementById("react-app-frame") as HTMLIFrameElement | null;
        if (iframe && event.data.height) {
          const minHeight = Math.max(event.data.height, 2000); // <-- NEW: set a lower bound
          iframe.style.height = `${minHeight}px`;
        }
      }
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);
  
  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signIn(email, password, rememberMe);
    } catch (error: unknown) {
      if (error instanceof Error) {
        alert(`Sign in failed: ${error.message}`);
      } else {
        alert("An unknown error occurred during sign in.");
      }
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signUp(email, password, firstName, lastName);
      alert("Account created successfully! Please verify your email before signing in.");
      setIsSignUp(false);
    } catch (error: unknown) {
      if (error instanceof Error) {
        alert(`Sign up failed: ${error.message}`);
      } else {
        alert("An unknown error occurred during sign up.");
      }
    }
  };

  const handleSignOut = async () => {
    try {
      await signOutUser();
    } catch (error: unknown) {
      if (error instanceof Error) {
        alert(`Sign out failed: ${error.message}`);
      } else {
        alert("An unknown error occurred during sign-out.");
      }
    }
  };

  return (
    <div className="member-page">
      <Navbar />

      <main className="member-container">
        {!isAuthenticated ? (
          <div className="form-container">
            <h2>{isSignUp ? "Sign Up" : "Sign In"}</h2>
            <form
              className="auth-form"
              onSubmit={isSignUp ? handleSignUp : handleSignIn}
            >
              {isSignUp && (
                <>
                  <input
                    type="text"
                    placeholder="First Name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                  />
                </>
              )}
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              {!isSignUp && (
                <label className="remember-me">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  Remember me
                </label>
              )}
              <button className="quiz-btn auth-btn" type="submit">
                {isSignUp ? "Sign Up" : "Sign In"}
              </button>
            </form>

            {!isSignUp && (
              <div className="forgot-password">Forgot Password?</div>
            )}

            <p className="auth-toggle">
              {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
              <button
                className="link-toggle"
                onClick={() => setIsSignUp(!isSignUp)}
              >
                {isSignUp ? "Sign In" : "Sign Up"}
              </button>
            </p>
          </div>
        ) : (
          <div className="member-frame-wrapper">
            <button className="sign-out-btn" onClick={handleSignOut}>
              Sign Out
            </button>
            <iframe
                id="react-app-frame"
                src={`${frontendBaseUrl}/?token=${encodeURIComponent(authToken || "")}`}
                allow="camera; microphone"
                scrolling="no"
                title="Belai Member App"
                style={{
                    width: "100%",
                    minHeight: "100vh",
                    border: "none",
                    marginTop: "20px",
                    backgroundColor: "white",
                    overflow: "hidden",
                }}
            />
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default MemberArea;