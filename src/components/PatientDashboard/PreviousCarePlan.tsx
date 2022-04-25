import React, { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../../states/app.context";
import PreviousCareItem from "./PreviousCareItem";

const PreviousCarePlan = () => {
  const { user } = useContext(AppContext);
  const carePlanList = user.previousCarePlans;
  const navigate = useNavigate();

  useEffect(() => {
    if (!user.email) navigate("/login");
    if (user?.role !== "patient") navigate("/");
  }, []);
  return (
    <div>
      <p>Previous Care Plans</p>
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
          {carePlanList?.map((it: any) => {
            <PreviousCareItem it={it} />;
          })}
        </tbody>
      </table>
    </div>
  );
};

export default PreviousCarePlan;
