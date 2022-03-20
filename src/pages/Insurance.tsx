import React, { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import NewInsurance from "../components/PatientDashboard/NewInsurance";
import { PrimaryInsurance } from "../components/PatientDashboard/PrimaryInsurance";
import { AppContext } from "../states/app.context";

export const Insurance = () => {
  const { user } = useContext(AppContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user.email) navigate("/login");
    if (user?.role !== "patient") navigate("/");
  }, [user]);
  if (user.primary?.company) return <PrimaryInsurance insurance={user.primary} />;
  return <NewInsurance />;
};
