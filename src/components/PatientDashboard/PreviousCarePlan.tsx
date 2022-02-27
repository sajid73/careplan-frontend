import React from "react";
import { FaWrench } from "react-icons/fa";
import { VscCopy } from "react-icons/vsc";

const PreviousCarePlan = () => {
  return (
    <div>
      <p>Previous Care Plans</p>
      <table className="commonTable">
        <thead>
          <th></th>
          <th>Care Plan</th>
          <th>Stage of Care</th>
          <th>Case Type</th>
          <th>Fee Schedule</th>
          <th>Phase of Degeneration</th>
        </thead>
        <tbody>
          <tr>
            <td>
              <FaWrench /> <VscCopy />
            </td>
            <td>II.36.2</td>
            <td>Initial Intensive</td>
            <td>Cash</td>
            <td>CHUSA</td>
            <td>2</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default PreviousCarePlan;
