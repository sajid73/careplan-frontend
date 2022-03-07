import React, { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { NoPermission } from "../components/Dashboard/NoPermission/NoPermission";
import { checkIsManagement, checkPermission } from "../hooks/appsHooks";
import { AppContext } from "../states/app.context";
import { CarePlan } from "../components/Dashboard/CarePlan/CarePlan";

export const CarePlanBuilderPage = () => {
  const { user } = useContext(AppContext);
  const navigate = useNavigate();
  const isManagement = checkIsManagement(user);
  const hasPermission = checkPermission(user, "care-plan-builder");
  useEffect(() => {
    if (!isManagement) {
      navigate("/");
    }
  }, []);
  if (hasPermission) return <CarePlan />;
  return <NoPermission />;
};
