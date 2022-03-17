import { useEffect, useState } from "react";
import { FaWrench } from "react-icons/fa";
import { getAllSchedule } from "../../../api";
import { ISchedule } from "../../../types";
import { AddSchedule } from "./AddSchedule";
import styles from "./FeeSchedule.module.scss";

const FeeSchedule = () => {
  const [schedules, setSchedules] = useState<ISchedule[]>([]);

  const getSchedules = async () => {
    const scheduleRes = await getAllSchedule();
    console.log(scheduleRes);
    if (scheduleRes) setSchedules(scheduleRes);
  };
  useEffect(() => {
    getSchedules();
  }, []);
  return (
    <div>
      <h2>Total Schedule: {schedules.length}</h2>
      <AddSchedule setSchedules={setSchedules} />
      <table className={styles.feeScheduleTable}>
        <thead>
          <th>Fee Schedule Name</th>
          <th>Description</th>
          <th>Amount</th>
          <th>Case Type</th>
        </thead>
        <tbody>
          {schedules.map((item) => (
            <tr key={item._id}>
              <td>
                <FaWrench /> {item.scheduleName}
              </td>
              <td>{item.description} </td>
              <td>$ {item.amount} </td>
              <td>{item.caseType} </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FeeSchedule;
