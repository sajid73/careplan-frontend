import React from "react";
import BuildCarePlan from "./BuildCarePlan";

export const CurrentCarePlan = () => {
  const currentPlan = {};
  // if (currentPlan) return <h2>Showing your current Care Plan</h2>;
  if (currentPlan) return <BuildCarePlan />;
  return <BuildCarePlan />;
};
