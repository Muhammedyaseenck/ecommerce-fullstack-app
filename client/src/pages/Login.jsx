import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { login, register, clearError } from "../store/authSlice";

function Login() {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { loading, error } = useSelector((s) => s.auth);

  const submit = async (e) => {
    e.preventDefault();
    const res =
      mode === "login"
        ? await dispatch(login({ email, password }))
        : await dispatch(register({ email, username, password }));
    if (!res.error) navigate(location.state?.from || "/");
  };

  return (
    <div className="auth-card">
      <h1>{mode === "login" ? "Login" : "Create Account"}</h1>
      <form onSubmit={submit}>
        <input type="email" placeholder="Email" value={email}
          onChange={(e) => setEmail(e.target.value)} required />
        {mode === "register" && (
          <input type="text" placeholder="Username" value={username}
            onChange={(e) => setUsername(e.target.value)} required />
        )}
        <input type="password" placeholder="Password" value={password}
          onChange={(e) => setPassword(e.target.value)} required />
        {error && <p className="error-text">{error}</p>}
        <button className="btn full" disabled={loading}>
          {loading ? "Please wait..." : mode === "login" ? "Login" : "Register"}
        </button>
      </form>
      <button
        className="link-btn"
        onClick={() => {
          dispatch(clearError());
          setMode(mode === "login" ? "register" : "login");
        }}
      >
        {mode === "login" ? "No account? Register" : "Have an account? Login"}
      </button>
    </div>
  );
}

export default Login;