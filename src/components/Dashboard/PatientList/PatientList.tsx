import React, { useEffect, useState } from "react";
import { BsSearch } from "react-icons/bs";
import { FaPlusCircle } from "react-icons/fa";
import { Pagination } from "../../Pagination";
import styles from "./PatientList.module.scss";
import { AntTable } from "./Table";

const PatientList = () => {
  const [itemPerPage, setItemPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPage, setTotalPage] = useState(() => Math.ceil(567 / itemPerPage));

  useEffect(() => {
    setTotalPage(Math.ceil(567 / itemPerPage));
  }, [itemPerPage]);
  return (
    <main>
      <div className="patient_list">
        <div className="sub_menu">
          <div className="search_field">
            <BsSearch />
            <input type="text" placeholder="search" />
          </div>
          <div className="add_patient">
            <FaPlusCircle /> Add New Patient
          </div>
        </div>
        {/* <table className={styles.patientTable}>
          <thead>
            <th>Patient Name</th>
            <th>Current Care Plan</th>
            <th>Case Type</th>
            <th>Fee Schedule</th>
          </thead>
          <tbody>
            <tr>
              <td>
                <div>
                  <FaPlusCircle /> Shane Davidson
                </div>
              </td>
              <td>II.36.2</td>
              <td>Cash</td>
              <td>CHUSA</td>
            </tr>
            <tr>
              <td>
                <div>
                  <FaPlusCircle /> Shane Davidson
                </div>
              </td>
              <td>II.36.2</td>
              <td>Cash</td>
              <td>CHUSA</td>
            </tr>
            <tr>
              <td>
                <div>
                  <FaPlusCircle /> Shane Davidson
                </div>
              </td>
              <td>II.36.2</td>
              <td>Cash</td>
              <td>CHUSA</td>
            </tr>
            <tr>
              <td>
                <div>
                  <FaPlusCircle /> Shane Davidson
                </div>
              </td>
              <td>II.36.2</td>
              <td>Cash</td>
              <td>CHUSA</td>
            </tr>
            <tr>
              <td>
                <div>
                  <FaPlusCircle /> Shane Davidson
                </div>
              </td>
              <td>II.36.2</td>
              <td>Cash</td>
              <td>CHUSA</td>
            </tr>
          </tbody>
        </table> */}
        <AntTable />
        {/* <Pagination
          itemPerPage={itemPerPage}
          totalPage={totalPage}
          setCurrentPage={setCurrentPage}
          setItemPerPage={setItemPerPage}
          currentPage={currentPage}
        /> */}
      </div>
    </main>
  );
};

export default PatientList;
