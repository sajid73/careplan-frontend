import { Skeleton } from "antd";
import { useEffect, useState } from "react";
import { getAllSchedule } from "../../../api";
import { ISchedule } from "../../../types";
import { AddSchedule } from "./AddSchedule";
import styles from "./FeeSchedule.module.scss";
import FeeScheduleDetails from "./FeeScheduleDetails";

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
      {schedules.length !== 0 ? (
        <table className={styles.feeScheduleTable}>
          <thead>
            <th>Fee Schedule Name</th>
            <th>Description</th>
            <th>Amount</th>
            <th>Case Type</th>
          </thead>
          <tbody>
            {schedules.map((item) => (
              <FeeScheduleDetails key={item._id} item={item} />
            ))}
          </tbody>
        </table>
      ) : (
        <Skeleton active />
      )}
    </div>
  );
};

export default FeeSchedule;
