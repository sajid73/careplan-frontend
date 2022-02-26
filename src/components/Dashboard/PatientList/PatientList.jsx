import React from 'react';
import { FaPlusCircle } from "react-icons/fa";
import styles from './PatientList.module.scss';

const PatientList = () => {
    return (
        <div>
            <input className={styles.topsection} type="search" name="search" id="" placeholder='search' />
            <span className={styles.topsection}> <FaPlusCircle /> Add New Patient</span>
            <table className={styles.patientTable}>
                <thead>
                    <th>Patient Name</th>
                    <th>Current Care Plan</th>
                    <th>Case Type</th>
                    <th>Fee Schedule</th>
                </thead>
                <tbody>
                    <tr>
                        <td><FaPlusCircle /> Shane Davidson</td>
                        <td>II.36.2</td>
                        <td>Cash</td>
                        <td>CHUSA</td>
                    </tr>
                    <tr>
                        <td><FaPlusCircle /> Shane Davidson</td>
                        <td>II.36.2</td>
                        <td>Cash</td>
                        <td>CHUSA</td>
                    </tr>
                    <tr>
                        <td><FaPlusCircle /> Shane Davidson</td>
                        <td>II.36.2</td>
                        <td>Cash</td>
                        <td>CHUSA</td>
                    </tr>
                    <tr>
                        <td><FaPlusCircle /> Shane Davidson</td>
                        <td>II.36.2</td>
                        <td>Cash</td>
                        <td>CHUSA</td>
                    </tr>
                    <tr>
                        <td><FaPlusCircle /> Shane Davidson</td>
                        <td>II.36.2</td>
                        <td>Cash</td>
                        <td>CHUSA</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
};

export default PatientList;