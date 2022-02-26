import React, { useContext, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AppContext } from "../states/app.context";

export const Home = () => {
  const { user } = useContext(AppContext);
  const navigate = useNavigate();
  useEffect(() => {
    if (!user.email) {
      navigate("login");
    }
  }, []);
  return (
    <div>
      Home Page, Protected <br />
      Go to <Link to="dashboard">Dashboard</Link>
    </div>
  );
};
