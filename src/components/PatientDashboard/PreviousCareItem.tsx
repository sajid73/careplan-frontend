import React, { useEffect, useState } from "react";
import { getPreviousCarePlan } from "../../api";
import { IcarePlans } from "../../types";

const PreviousCareItem = ({ item }: any) => {
  const [plan, setPlan] = useState<IcarePlans>();
  const gettingData = async () => {
    const response = await getPreviousCarePlan(item);
    setPlan(response?.data?.data?.plan);
  };
  useEffect(() => {
    gettingData();
  }, []);

  return (
    <tr key={item._id}>
      <td></td>
      <td>{plan?.carePlan}</td>
      <td>{plan?.stageOfCare}</td>
      <td>{plan?.adjustments.caseType}</td>
      <td>{plan?.adjustments?.feeSchedule?.name}</td>
      <td>{plan?.phaseOfDegeneration}</td>
    </tr>
  );
};

export default PreviousCareItem;
