import React from "react";
import { Link, Outlet } from "react-router-dom";
import { Header } from "../components/Header";
import styles from "./Dashboard.module.scss";

const Dashboard = () => {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
};

export default Dashboard;
