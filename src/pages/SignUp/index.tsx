import type React from "react";
import { useState } from "react";
import styles from "./index.module.css";
import useAuth from "../../Hooks/useAuth";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const navigate = useNavigate();
  const { createUser, error, loading } = useAuth({
    onSuccess: () => {
      navigate("/");
    },
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    await createUser(email, password, name);
  };

  return (
    <div className={styles.container}>
      <h1 style={{ color: "white", textAlign: "center" }}>SignUp</h1>
      <form onSubmit={handleSubmit} className={styles.formWrapper}>
        <input
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="text"
          placeholder="Input Your Email"
        />
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          type="text"
          placeholder="Input Your Name"
        />
        <input
          required
          value={password}
          type="password"
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Input Your Password"
        />
        <button type="submit">{loading ? "Loading..." : "Sign Up"}</button>
        {error && <span className={styles.errorText}>{error} </span>}
      </form>
    </div>
  );
};

export default SignUp;
