import React from "react";
import { Link, Outlet } from "react-router-dom";
import styles from "./Dashboard.module.scss";

const Dashboard = () => {
  return (
    <>
      <div className={styles.dashboardBar}>
        <Link to="/dashboard">User settings</Link>
        <br />
        <Link to="patientlist">Patient List</Link>
        <br />
        <Link to="feeschedule">Fee Schedule</Link>
        <br />
        <Link to="careplans">Care Plans</Link>
        <br />
      </div>
      <Outlet />
    </>
  );
};

export default Dashboard;
