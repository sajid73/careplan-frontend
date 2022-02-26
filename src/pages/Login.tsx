import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../states/app.context";
import { User } from "../types";

export const Login = () => {
  const { user, setUser } = useContext(AppContext);
  console.log(user.email);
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
  useEffect(() => {
    if (user.email) {
      // navigate("/");
    }
  }, [user]);
  return (
    <div>
      <h2>Login</h2>
      <div>
        <form onSubmit={handleLogin}>
          <p>
            Email:{" "}
            <input
              type="text"
              placeholder="email"
              onChange={handleChange}
              name="email"
            />{" "}
          </p>
          <p>
            Password:{" "}
            <input
              type="password"
              placeholder="password"
              onChange={handleChange}
              name="password"
            />{" "}
          </p>
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
};
