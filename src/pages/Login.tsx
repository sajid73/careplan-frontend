import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Layout } from "../components/Layout";
import { AppContext } from "../states/app.context";
import { User } from "../types";
import styles from "./Login.module.scss";

export const Login = () => {
  const { user, setUser } = useContext(AppContext);
  const [error, setError] = useState(false);
  const navigate = useNavigate();
  const [data, setData] = useState<User>({ email: "", password: "" });
  const handleChange = (e: any) => {
    const update = { ...data, [e.target.name]: e.target.value };
    setData(update);
  };
  const handleLogin = (e: any) => {
    e.preventDefault();
    localStorage.setItem("user", JSON.stringify(data));
    setUser(data);
  };
  const validateEmail = () => {
    const validEmail = String(data.email)
      .toLowerCase()
      .match(
        /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
      );
    if (validEmail) setError(false);
    else setError(true);
  };
  useEffect(() => {
    if (user.email) {
      // navigate("/");
    }
  }, [user]);
  return (
    <Layout>
      <div className={styles.login}>
        <h2>Login</h2>
        <div>
          <form onSubmit={handleLogin}>
            <p>
              <input
                type="text"
                onBlur={validateEmail}
                placeholder="email"
                onChange={handleChange}
                name="email"
              />{" "}
            </p>
            {error && <p className="error">Email is not valid.</p>}
            <p>
              <input
                type="password"
                placeholder="password"
                onChange={handleChange}
                name="password"
              />{" "}
            </p>
            <button type="submit" disabled={error || !!data.password}>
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
    </Layout>
  );
};
