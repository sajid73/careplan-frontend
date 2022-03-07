import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AppContext } from "../states/app.context";
import { users } from "../states/demoDb";
import styles from "./Login.module.scss";

export const Login = () => {
  const { user, setUser } = useContext(AppContext);
  const navigate = useNavigate();
  const [data, setData] = useState({ email: "", password: "" });
  const handleChange = (e: any) => {
    const update = { ...data, [e.target.name]: e.target.value };
    setData(update);
  };
  const handleLogin = (e: any) => {
    e.preventDefault();
    // store user email for testing purpose
    localStorage.setItem("email", JSON.stringify(data.email));
    const exists = users.find((user) => user.email === data.email);
    if (exists) setUser(exists);
    else alert("User not found, please register first.");
  };

  useEffect(() => {
    if (user?.email) {
      navigate("/");
    }
  }, [user]);

  return (
    <div className={styles.login}>
      <h2>Login</h2>
      {user?.email}
      <div>
        <form onSubmit={handleLogin}>
          <p>
            <input type="email" placeholder="email" onChange={handleChange} name="email" />{" "}
          </p>
          <p>
            <input type="password" placeholder="password" onChange={handleChange} name="password" />{" "}
          </p>
          <button type="submit" disabled={!data.password}>
            Login
          </button>
          <p>Forgot username or password?</p>
        </form>
      </div>
      <p>
        Do not have a account?
        <Link to={"/register"}>Register now</Link>
      </p>
    </div>
  );
};
