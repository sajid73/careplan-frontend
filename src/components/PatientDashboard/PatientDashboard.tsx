import { Input } from "antd";
import { useContext, useEffect, useState } from "react";
import { Link, Outlet, useNavigate, useParams } from "react-router-dom";
import { findPatient } from "../../api";
import { AppContext } from "../../states/app.context";
import styles from "./PatientDashboard.module.scss";

const PatientDashboard = () => {
  const { user, setUser, loading } = useContext(AppContext);
  const [patient, setPatient] = useState<any>({})
  const navigate = useNavigate();
  const { pid } = useParams();

  const loadPatient = async () => {
    const res = await findPatient(pid);
    if(res.status === 200){
      setPatient(res.data.patient);
    }
  }
  useEffect(() => {
    loadPatient();
    console.log(pid);
    if (loading) return;
    if (user?.email === undefined) {
      navigate("/login");
    }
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
          <Link to="/patient">Insurance</Link>
        </li>
        <li>
          <Link to="/patient/create-careplan">Create Care Plan</Link>
        </li>
        <li>
          <Link to="/patient/previous-care-plans">Previous Care Plan</Link>
        </li>
      </ul>
      <div className={styles.patientOutlet}>
        <Outlet />
      </div>
    </div>
  );
};

export default PatientDashboard;
