import { Modal } from "antd";
import { useState } from "react";
import { FaPlusCircle } from "react-icons/fa";
import { CarePlanBuilder } from "./CarePlanBuilder";
import { CareItem } from "./CareItem";

const demoPlan = [
  { name: "11.54.23", stage: "Initial Intensive" },
  { name: "CC.68", stage: "Corrective" },
  { name: "11.52.22", stage: "Initial Intensive" },
];

export const CarePlan = () => {

  return (
    <main>
      <CarePlanBuilder />
      <h2>Care Plan builder</h2>
      <div className="care_list">
        <div>
          <span />
          <span>Care Plane Name</span>
          <span>Stage of care</span>
        </div>
        {demoPlan.map((plan) => (
          <CareItem
            onOpen={null}
            item={plan}
            key={plan.name}
          />
        ))}
      </div>
    </main>
  );
};
