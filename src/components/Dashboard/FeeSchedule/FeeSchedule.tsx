import React, { useState } from "react";
import { FaPlusCircle, FaWrench } from "react-icons/fa";
import { Modal } from "../../Modal";
import styles from "./FeeSchedule.module.scss";
import NewFeeSchedule from "./NewFeeSchedule";

const FeeSchedule = () => {
  const [modal, setModal] = useState(false);
  return (
    <div>
      <h3 className={styles.add} onClick={() => setModal(true)}>
        <FaPlusCircle /> Add Fee Schedule
      </h3>
      <table className={styles.feeScheduleTable}>
        <thead>
          <th>Fee Schedule</th>
          <th>Case Type</th>
        </thead>
        <tbody>
          <tr>
            <td>
              <FaWrench /> Personal Injury
            </td>
            <td>Personal Injury</td>
          </tr>
          <tr>
            <td>Blue Cross Blue Sheild</td>
            <td>Insurance</td>
          </tr>
        </tbody>
      </table>
      {modal && (
        <Modal onClose={() => setModal(false)}>
          <NewFeeSchedule />
        </Modal>
      )}
    </div>
  );
};

export default FeeSchedule;
