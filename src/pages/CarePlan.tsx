import React, { useState } from "react";
import { FaPlusCircle } from "react-icons/fa";
import { CarePlanBuilder } from "../components/CarePlanBuilder";
import { Modal } from "../components/Modal";
import { CareItem } from "./CareItem";

const demoPlan = [
  { name: "11.54.23", stage: "Initial Intensive" },
  { name: "CC.68", stage: "Corrective" },
  { name: "11.52.22", stage: "Initial Intensive" },
];

export const CarePlan = () => {
  const [openModal, setOpenModal] = useState(false);
  return (
    <main>
      <h3 style={{ marginLeft: "10%" }}>
        <FaPlusCircle /> Add Fee Schedule
      </h3>
      <h2>Care Plan builder</h2>
      <div className="care_list">
        <div>
          <span />
          <span>Care Plane Name</span>
          <span>Stage of care</span>
        </div>
        {demoPlan.map((plan) => (
          <CareItem
            onOpen={() => setOpenModal(true)}
            item={plan}
            key={plan.name}
          />
        ))}
      </div>
      {openModal && (
        <Modal onClose={() => setOpenModal(false)}>
          <CarePlanBuilder />
        </Modal>
      )}
    </main>
  );
};
