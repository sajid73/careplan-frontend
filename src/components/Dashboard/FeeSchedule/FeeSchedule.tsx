import { useEffect, useState } from "react";
import { FaPlusCircle, FaWrench } from "react-icons/fa";
import { getAllSchedule } from "../../../api";
import { ISchedule } from "../../../types";
import { Modal } from "../../Modal";
import styles from "./FeeSchedule.module.scss";
import NewFeeSchedule from "./NewFeeSchedule";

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
  const [modal, setModal] = useState(false);
  return (
    <div>
      <h2>Total Schedules: {schedules.length}</h2>
      <h3 className={styles.add} onClick={() => setModal(true)}>
        <FaPlusCircle /> Add Fee Schedule
      </h3>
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
      {modal && (
        <Modal onClose={() => setModal(false)}>
          <NewFeeSchedule />
        </Modal>
      )}
    </div>
  );
};

export default FeeSchedule;
