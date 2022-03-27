import { CareItem } from "./CareItem";
import { NewCarePlanTemplate } from "./CarePlanBuilder";

const demoPlan = [
  { name: "11.54.23", stage: "Initial Intensive" },
  { name: "CC.68", stage: "Corrective" },
  { name: "11.52.22", stage: "Initial Intensive" },
];

export const CarePlan = () => {
  return (
    <main>
      <h2>Care Plan builder</h2>
      <NewCarePlanTemplate />
      <div className="care_list">
        <div>
          <span />
          <span>Care Plane Name</span>
          <span>Stage of care</span>
        </div>
        {demoPlan.map((plan) => (
          <CareItem onOpen={null} item={plan} key={plan.name} />
        ))}
      </div>
    </main>
  );
};
