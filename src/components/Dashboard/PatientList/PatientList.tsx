import { Button, Modal } from "antd";
import React, { useEffect, useState } from "react";
import { BsSearch } from "react-icons/bs";
import { FaPlusCircle } from "react-icons/fa";
import { getAllPatient } from "../../../api";
import { IUser } from "../../../types";
import { Pagination } from "../../Pagination";
import styles from "./PatientList.module.scss";
// import { AntTable } from "./Table";

const PatientList = () => {
  const [patients, setPatients] = useState<IUser[]>([]);

  const [visible, setVisible] = React.useState(false);
  const [confirmLoading, setConfirmLoading] = React.useState(false);
  const [modalText, setModalText] = React.useState("Content of the modal");

  const showModal = () => {
    setVisible(true);
  };

  const handleOk = () => {
    setModalText("The modal will be closed after two seconds");
    setConfirmLoading(true);
    setTimeout(() => {
      setVisible(false);
      setConfirmLoading(false);
    }, 2000);
  };

  const handleCancel = () => {
    console.log("Clicked cancel button");
    setVisible(false);
  };

  const getPatients = async () => {
    const patientsRes = await getAllPatient();
    if (patientsRes) setPatients(patientsRes);
  };
  useEffect(() => {
    getPatients();
  }, []);
  const [itemPerPage, setItemPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPage, setTotalPage] = useState(() => Math.ceil(patients.length / itemPerPage));

  const getCurrentRange = () => {
    return [itemPerPage * (currentPage - 1), itemPerPage * currentPage];
  };
  useEffect(() => {
    setTotalPage(Math.ceil(patients.length / itemPerPage));
  }, [itemPerPage, patients]);
  return (
    <main>
      <div className="patient_list">
        <div className="sub_menu">
          <div className="search_field">
            <BsSearch />
            <input type="text" placeholder="search" />
          </div>
          <div className="add_patient">
            <Button type="primary" style={{ display: "flex", alignItems: "center", gap: "10px" }} onClick={showModal}>
              <FaPlusCircle /> Add New Patient
            </Button>
          </div>
          <h2>Total Patients: {patients.length}</h2>
        </div>
        <table className={styles.patientTable}>
          <thead>
            <th>Patient Name</th>
            <th>Current Care Plan</th>
            <th>Case Type</th>
            <th>Fee Schedule</th>
          </thead>
          <tbody>
            {patients.slice(...getCurrentRange()).map((patient) => (
              <tr key={patient._id}>
                <td>
                  <div>
                    <FaPlusCircle /> {patient.firstName} {patient.lastName}
                  </div>
                </td>
                <td>{patient.currentCarePlan?.planName || "No Care Plan"}</td>
                <td>{patient.cash || "Not Defined"}</td>
                <td>{patient.schedule?.scheduleName || "Not selected"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {/* <AntTable /> */}
        <Pagination
          itemPerPage={itemPerPage}
          totalPage={totalPage}
          setCurrentPage={setCurrentPage}
          setItemPerPage={setItemPerPage}
          currentPage={currentPage}
        />
      </div>
      <Modal title="Title" visible={visible} onOk={handleOk} confirmLoading={confirmLoading} onCancel={handleCancel}>
        <p>{modalText}</p>
      </Modal>
    </main>
  );
};

export default PatientList;
