import { Button, Input, Modal } from "antd";
import React, { useEffect, useState } from "react";
import { BsSearch } from "react-icons/bs";
import { FaPlusCircle } from "react-icons/fa";
import { addPatient, getAllPatient } from "../../../api";
import { IUser } from "../../../types";
import { Pagination } from "../../Pagination";
import styles from "./PatientList.module.scss";
// import { AntTable } from "./Table";

const PatientList = () => {
  const [patients, setPatients] = useState<IUser[]>([]);

  const [visible, setVisible] = useState(false);
  const [detailsModal, setDetailsModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [newPatient, setNewPatient] = useState<IUser>({});
  const showModal = () => {
    setVisible(true);
  };
  const handleChange = (e: any) => {
    const updates = { ...newPatient, [e.target.name]: e.target.value };
    setNewPatient(updates);
  };
  const validateForm = () => {
    const { firstName, lastName, email, password } = newPatient;
    if (firstName && lastName && email && password) {
      return true;
    }
    return false;
  };
  const handleAddPatient = async () => {
    const isValid = validateForm();
    if (!isValid) {
      alert("Please fill all the information");
      return;
    }
    setLoading(true);

    const addResponse = await addPatient(newPatient);
    if (addResponse) {
      setVisible(false);
      setLoading(false);
      setNewPatient({});
      setPatients([...patients, addResponse]);
      return;
    }
    setLoading(false);
    alert("Failed to add patient. Please try again.");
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
                    <FaPlusCircle onClick={() => setDetailsModal(true)} /> {patient.firstName} {patient.lastName}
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
      <Modal
        title="Add Patient"
        visible={visible}
        onOk={handleAddPatient}
        confirmLoading={loading}
        onCancel={handleCancel}
        footer={[
          <Button key="back" onClick={handleCancel}>
            Cancel
          </Button>,
          <Button key="submit" type="primary" loading={loading} onClick={handleAddPatient}>
            Add Patient
          </Button>,
        ]}
      >
        <div className="form">
          <Input onChange={handleChange} value={newPatient.firstName} name="firstName" placeholder="First name" />
          <Input onChange={handleChange} value={newPatient.lastName} name="lastName" placeholder="Last name" />
          <Input onChange={handleChange} value={newPatient.email} name="email" placeholder="Email" type="email" />
          <Input
            onChange={handleChange}
            value={newPatient.password}
            name="password"
            type="password"
            placeholder="Password"
          />
        </div>
      </Modal>
      <Modal
        title="Patient Details"
        visible={detailsModal}
        onCancel={() => setDetailsModal(false)}
        footer={[
          <Button key="back" onClick={() => setDetailsModal(false)}>
            Close
          </Button>,
        ]}
      >
        {/* Patient Details will be here */}
        Patient Details
      </Modal>
    </main>
  );
};

export default PatientList;
