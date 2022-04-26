import React, { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../../states/app.context";
import PreviousCareItem from "./PreviousCareItem";

const PreviousCarePlan = () => {
  const { user } = useContext(AppContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user.email) navigate("/login");
    if (user?.role !== "patient") navigate("/");
  }, [user]);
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
