import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword, getAuth } from "firebase/auth";
import "./Login.css";

const ALLOWED_USERS = ["akj_work@yahoo.com"]; // ✅ update with your allowed email(s)

const Login = (): React.JSX.Element => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const auth = getAuth();

    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      if (!ALLOWED_USERS.includes(result.user.email || "")) {
        await auth.signOut();
        setError("Unauthorized user.");
      } else {
        navigate("/admin/marketing");
      }
    } catch (err) {
      setError("Invalid credentials. Please try again." +err);
    }
  };

  return (
    <div className="login-container">
      <form className="login-box" onSubmit={handleLogin}>
        <h2>Admin Login</h2>
        {error && <p className="error-message">{error}</p>}
        <input
          type="email"
          placeholder="Email"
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
        <button type="submit">Log In</button>
      </form>
    </div>
  );
};

export default Login;
