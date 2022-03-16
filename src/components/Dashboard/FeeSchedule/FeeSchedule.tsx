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
      <AddSchedule />
      <table className={styles.feeScheduleTable}>
        <thead>
          <th>Fee Schedule</th>
          <th>Case Type</th>
        </thead>
        <tbody>
          {schedules.map((item) => (
            <tr key={item._id}>
              <td>
                <FaWrench /> {item.scheduleName}
              </td>
              <td>{item.caseType} </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FeeSchedule;
