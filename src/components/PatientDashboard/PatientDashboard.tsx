import { Input } from "antd";
import { useContext, useEffect } from "react";
import { Link, Outlet, useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../../states/app.context";
import styles from "./PatientDashboard.module.scss";

const PatientDashboard = () => {
  const { user, loading, getPatient, patient } = useContext(AppContext);
  const navigate = useNavigate();
  const { pid } = useParams();

  useEffect(() => {
    getPatient(pid);
    if (loading) return;
    if (user?.email === undefined) {
      navigate("/login");
    }
    console.log(patient);
  }, []);
  return (
    <div className={styles.patientDashboard}>
      <div>
        <label>
          Patient Name: 
          <Input value={`${patient?.firstName} ${patient?.lastName}`} style={{width: "200px"}} />
        </label>
        <label className={styles.patientdob}>
          DOB <input type="date" id="dob" name="dob" defaultValue={patient?.dob?.slice(0,10)} disabled />
        </label>
      </div>
      <ul className={styles.patientDashTab}>
        <li>
          <Link to="">Insurance</Link>
        </li>
        <li>
          <Link to="create-careplan">Create Care Plan</Link>
        </li>
        <li>
          <Link to="previous-care-plans">Previous Care Plan</Link>
        </li>
      </ul>
      <div className={styles.patientOutlet}>
        <Outlet />
      </div>
    </div>
  );
};

export default PatientDashboard;
