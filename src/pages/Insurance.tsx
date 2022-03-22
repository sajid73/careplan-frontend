import React, { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import NewInsurance from "../components/PatientDashboard/NewInsurance";
import { PrimaryInsurance } from "../components/PatientDashboard/PrimaryInsurance";
import { AppContext } from "../states/app.context";

export const Insurance = () => {
  const { user } = useContext(AppContext);
  // console.log(user.primaryInsurence);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user.email) navigate("/login");
    if (user?.role !== "patient") navigate("/");
  }, [user]);
  if (user.primaryInsurence?.primaryInsurence.company)
    return (
      <PrimaryInsurance insurance={user.primaryInsurence.primaryInsurence} />
    );
  return <NewInsurance />;
};
