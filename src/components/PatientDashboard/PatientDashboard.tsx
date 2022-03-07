import React from "react";
import { Link, Outlet } from "react-router-dom";
import styles from "./PatientDashboard.module.scss";

const PatientDashboard = () => {
  return (
    <div className={styles.patientDashboard}>
      <div>
        <label>
          Patient Name
          <input type="text" name="patientName" id="patientName" />
        </label>
        <label className={styles.patientdob}>
          DOB <input type="text" name="dob" id="dob" />
        </label>
      </div>
      <ul className={styles.patientDashTab}>
        <li>
          <Link to="/patient">Insurance</Link>
        </li>
        <li>
          <Link to="/patient/create-careplan">Create Care Plan</Link>
        </li>
        <li>
          <Link to="/patient/previous-care-plans">Previous Care Plan</Link>
        </li>
      </ul>
      <div className={styles.patientOutlet}>
        <Outlet />
      </div>
    </div>
  );
};

export default PatientDashboard;
