import React from "react";
import { FaPlusCircle, FaWrench } from "react-icons/fa";
import styles from "./TeamMembers.module.scss";

const TeamMembers = () => {
  return (
    <div>
      <h3 className={styles.addmember}>
        <FaPlusCircle /> Add New Team Member
      </h3>
      <table className={styles.teamTable}>
        <thead>
          <th>Team Member Name</th>
          <th>Email</th>
          <th></th>
        </thead>
        <tbody>
          <td>
            <FaWrench /> Shane Davidson
          </td>
          <td>drshane@novolincoln.com</td>
          <td className={styles.roles}>
            <label>
              <input name="insurance" type="checkbox" />
              Insurance Tab
            </label>
            <label>
              <input name="buildcareplan" type="checkbox" />
              Build Care Plan
            </label>
            <label>
              <input name="feeschedules" type="checkbox" />
              Fee Schedules
            </label>
            <label>
              <input name="careplans" type="checkbox" />
              Care Plans
            </label>
          </td>
        </tbody>
      </table>
    </div>
  );
};

export default TeamMembers;
