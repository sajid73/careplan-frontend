import { ICareplan, IInsurance } from "../types";
const adjustment = 12;
const xrayPrice = 45.78;
const fee = 50;

export const calculatePayment = (plan: ICareplan, insurance: IInsurance) => {
  const unCoveredVisits = plan.visits - (insurance.visits_allowed + insurance.visits_used);
  const coveredVisits = plan.visits - unCoveredVisits;
  const coveredExams = plan.exams.qty > 0 ? Math.floor(coveredVisits / adjustment) : 0;
  const unCoveredExams = plan.exams?.qty || 0 - coveredExams;
  const xrayPayment = plan.xrays.qty > 0 ? plan.xrays?.qty * xrayPrice : 0;
  const totalCost = (plan.visits + plan.exams.qty) * fee + xrayPayment;
  const coveredCost = (coveredVisits + (plan.exams.qty - unCoveredExams)) * fee;
  const deductLeft = insurance.individual_deductable - insurance.individual_deductable_Met;
  const xrayCoverage =
    insurance.x_ray_coverage === "yes" ? xrayPayment * ((100 - (insurance.x_ray_percent_coverage || 0)) / 100) : 0;
  console.log(coveredCost, "coveredCost", deductLeft, xrayCoverage);
  const insuranceCovered =
    deductLeft > coveredCost
      ? coveredCost + xrayCoverage
      : (coveredCost - deductLeft) * ((100 - insurance.allowed_percentage) / 100) + deductLeft + xrayCoverage;
  console.log(insuranceCovered, "covered");
  const patientCost = Number((totalCost - insuranceCovered).toFixed(2));
  return { totalCost, patientCost };
};
