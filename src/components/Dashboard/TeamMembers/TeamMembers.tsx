import React, { useContext } from "react";
import { FaPlusCircle, FaWrench } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { checkIsManagement } from "../../../hooks/appsHooks";
import { AppContext } from "../../../states/app.context";
import styles from "./TeamMembers.module.scss";

const TeamMembers = () => {
  const { user } = useContext(AppContext);
  const navigate = useNavigate();
  const isManagement = checkIsManagement(user);
  const isAdmin = user.role === "administrator";
  if (!isManagement) navigate("/");
  return (
    <div>
      {isAdmin && (
        <h3 className={styles.addmember}>
          <FaPlusCircle /> Add New Team Member
        </h3>
      )}
      <table className={styles.teamTable}>
        <thead>
          <th>Team Member Name</th>
          <th>Email</th>
          <th></th>
        </thead>
        <tbody>
          <td>{isAdmin && <FaWrench />} Shane Davidson</td>
          <td>drshane@novolincoln.com</td>
          <td className={styles.roles}>
            <label>
              <input name="insurance" type="checkbox" disabled={!isAdmin} readOnly={!isAdmin} />
              Insurance Tab
            </label>
            <label>
              <input name="buildcareplan" type="checkbox" disabled={!isAdmin} readOnly={!isAdmin} />
              Build Care Plan
            </label>
            <label>
              <input name="feeschedules" type="checkbox" disabled={!isAdmin} readOnly={!isAdmin} />
              Fee Schedules
            </label>
            <label>
              <input name="careplans" type="checkbox" disabled={!isAdmin} readOnly={!isAdmin} />
              Care Plans
            </label>
          </td>
        </tbody>
      </table>
    </div>
  );
};

export default TeamMembers;
