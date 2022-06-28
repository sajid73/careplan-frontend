import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { findPatient } from "../../api";
import { AppContext } from "../../states/app.context";
import PreviousCareItem from "./PreviousCareItem";

const PreviousCarePlan = () => {
  const { user, loading } = useContext(AppContext);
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
    <div>
      <h1 style={{ textAlign: "center" }}>Previous Care Plans</h1>
      <table className="commonTable">
        <thead>
          <tr>
            <th></th>
            <th>Care Plan</th>
            <th>Stage of Care</th>
            <th>Case Type</th>
            <th>Fee Schedule</th>
            <th>Phase of Degeneration</th>
          </tr>
        </thead>
        <tbody>
          {user.previousCarePlans.length === 0 ? (
            <p>No data found</p>
          ) : (
            user.previousCarePlans.map((item: any) => (
              <PreviousCareItem key={item._id} item={item} />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default PreviousCarePlan;
