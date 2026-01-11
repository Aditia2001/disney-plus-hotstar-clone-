import type React from "react";
import { useState } from "react";
import styles from "./index.module.css";
import useAuth from "../../Hooks/useAuth";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const { login, loading, error } = useAuth({
    onSuccess: () => {
      navigate("/");
    },
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("login");
    await login(email, password);
  };

  return (
    <div className={styles.container}>
      <h1 style={{ color: "white", textAlign: "center" }}>Login</h1>
      <form onSubmit={handleSubmit} className={styles.formWrapper}>
        <input
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="text"
          placeholder="Input Your email"
        />
        <input
          required
          value={password}
          type="password"
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Input Your Password"
        />
        <button type="submit">{loading ? "Loading..." : "Login"}</button>
        {error && <span className={styles.errorText}>{error} </span>}
        <Link className={styles.signupText} to="/signup">
          No account yet ? Sign Up here
        </Link>
      </form>
    </div>
  );
};

export default Login;
