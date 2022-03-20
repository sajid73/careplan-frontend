import { Spin } from "antd";
import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../api";
import { LoadingScreen } from "../components/LoadingScreen";
import { AppContext } from "../states/app.context";
import styles from "./Login.module.scss";

export const Login = () => {
  const { user, setUser, loading, setPrimary } = useContext(AppContext);
  const [process, setProcess] = useState(false);
  const navigate = useNavigate();
  const [data, setData] = useState({ email: "", password: "" });
  const handleChange = (e: any) => {
    const update = { ...data, [e.target.name]: e.target.value };
    setData(update);
  };
  const handleLogin = async (e: any) => {
    e.preventDefault();
    setProcess(true);
    const userRes = await loginUser(data);
    if (userRes) {
      setUser({ ...userRes.user, primary: userRes.primary });
      console.log(userRes.primary);
      setPrimary(userRes.primary);
    }  else {
      setProcess(false);
      alert("User not found, please register first.");
    }
  };

  useEffect(() => {
    if (user?.email) {
      navigate("/");
    }
  }, [user]);
  if (loading) return <LoadingScreen />;
  return (
    <div className={styles.login}>
      <Spin spinning={process}>
        <h2>Login</h2>
        {user?.email}
        <div>
          <form onSubmit={handleLogin}>
            <p>
              <input
                type="email"
                placeholder="email"
                onChange={handleChange}
                name="email"
              />{" "}
            </p>
            <p>
              <input
                type="password"
                placeholder="password"
                onChange={handleChange}
                name="password"
              />{" "}
            </p>
            <button type="submit" disabled={!data.password}>
              Login
            </button>
            <p>Forgot username or password?</p>
          </form>
        </div>
        <p>
          Do not have a account?
          <Link to={"/register"}> Register now</Link>
        </p>
      </Spin>
    </div>
  );
};
