import { codeStruct, ICareplan, IInsurance } from "../types";
const adjustment = 12;
const xrayPrice = 100;
const fee = 50;

// get covered visits
// uncovered visits
// covered exams
// uncovered exams
// covered addons
// uncovered addons
// covered therapy
// uncovered therapy
// covered xray

export const calculateCost = (plan: ICareplan, insurance: IInsurance) => {
  const { company, allowed_percentage, x_ray_percent_coverage, x_rays_subject_to_deductable } = insurance;
  const deductLeft = insurance.individual_deductable - insurance.individual_deductable_Met;
  const coveredVisits = insurance.visits_allowed - insurance.visits_used;
  const uncoveredVisits = plan.adjustments.qty - coveredVisits;

  const coveredVisitsCost =
    company in (plan.adjustments.feeSchedule.companyCost || {})
      ? coveredVisits * plan.adjustments.feeSchedule.companyCost[company]
      : coveredVisits * plan.adjustments.feeSchedule.cost;

  const coveredVisitsShareCost =
    coveredVisitsCost > deductLeft ? ((coveredVisitsCost - deductLeft) * (100 - allowed_percentage)) / 100 : 0;
  const uncoveredVisitsCost = uncoveredVisits * plan.adjustments.feeSchedule.cost;

  const examCost = Object.keys(plan.exams)
    ?.map((ex) => plan.exams[ex].item.cost * plan.exams[ex].qty)
    .reduce((sum, cur) => sum + cur, 0);

  const xrayCost = Object.keys(plan.xrays)
    ?.map((x) => plan.xrays[x].item.cost * plan.xrays[x].qty)
    .reduce((sum, cur) => sum + cur, 0);
  const xrayCostCoverage = x_ray_percent_coverage > 0 ? (xrayCost * (x_ray_percent_coverage || 0)) / 100 : 0;
  const xrayCostUser = xrayCost - xrayCostCoverage;
  const addonsCost = Object.keys(plan.addons)
    ?.map((ex) => plan.addons[ex].item.cost * plan.addons[ex].qty)
    .reduce((sum, cur) => sum + cur, 0);
  const therapyCost = Object.keys(plan.therapies || {})
    .map((ex) => plan.therapies[ex].item.cost * plan.therapies[ex].qty)
    .reduce((sum, cur) => sum + cur, 0);
  const insuranceCost = coveredVisitsCost - coveredVisitsShareCost + xrayCostCoverage;

  const userCost = coveredVisitsShareCost + uncoveredVisitsCost + examCost + xrayCostUser + therapyCost + addonsCost;
  return { insuranceCost, userCost };
};

// export const calculatePayment = (plan: ICareplan, insurance: IInsurance) => {
//   const unCoveredVisits = plan.visits - (insurance.visits_allowed - insurance.visits_used);
//   const coveredVisits = plan.visits - unCoveredVisits;
//   const coveredExams = plan.exams.qty > 0 ? Math.floor(coveredVisits / adjustment) : 0;
//   const unCoveredExams = plan.exams?.qty || 0 - coveredExams;
//   const xrayPayment = plan.xrays.qty > 0 ? plan.xrays?.qty * xrayPrice : 0;
//   const totalCost = (plan.visits + plan.exams.qty) * fee + xrayPayment;
//   const coveredCost = (coveredVisits + (plan.exams.qty - unCoveredExams)) * fee;
//   const deductLeft = insurance.individual_deductable - insurance.individual_deductable_Met;
//   const xrayCoverage =
//     insurance.x_ray_coverage === "yes" ? xrayPayment * ((100 - (insurance.x_ray_percent_coverage || 0)) / 100) : 0;
//   console.log(coveredCost, "coveredCost", deductLeft, xrayCoverage);
//   const insuranceCovered =
//     deductLeft > coveredCost
//       ? coveredCost + xrayCoverage
//       : (coveredCost - deductLeft) * ((100 - insurance.allowed_percentage) / 100) + deductLeft + xrayCoverage;
//   console.log(insuranceCovered, "covered");
//   const patientCost = Number((totalCost - insuranceCovered).toFixed(2));
//   return { totalCost, patientCost };
// };

export const latestCalculations = (codeList: codeStruct[], clientPlan: any, defaultFS: any) => {
  let totalVisits = 0;
  const getCodeCosts = (codes: any) =>
    codes.reduce((sum: number, item: any) => {
      const code = codeList.find((code) => item.code === code.code);
      const amount = code?.amount[clientPlan.feeSchedule] || code?.amount[defaultFS._id] || 0;
      const visits = item.visits || 0;
      totalVisits += visits;
      return sum + amount * visits;
    }, 0);

  const adjustments = Object.values(clientPlan.carePlan.Adjustments);
  const exams = Object.values(clientPlan.carePlan.Exams);
  const xrays = Object.values(clientPlan.carePlan.XRays);
  const therapies = Object.values(clientPlan.carePlan.Therapies);
  const addOns = Object.values(clientPlan.carePlan.AddOns);

  const adjustmentCosts = adjustments.length ? getCodeCosts(adjustments) : 0;
  const examCosts = exams.length ? getCodeCosts(exams) : 0;
  const xrayCosts = exams.length ? getCodeCosts(xrays) : 0;
  const addOnsCosts = exams.length ? getCodeCosts(addOns) : 0;
  const therapyCosts = exams.length ? getCodeCosts(therapies) : 0;
  const totalCost = adjustmentCosts + examCosts + xrayCosts + addOnsCosts + therapyCosts;
  const avgVisitsCost = Number((totalCost / totalVisits).toFixed(2));
  const insuranceCoverage = Number((avgVisitsCost * clientPlan.insuranceVisits).toFixed(2));
  const userCost = totalCost < insuranceCoverage ? 0 : totalCost - insuranceCoverage;
  const monthlyCost = Number((userCost / clientPlan.carePlan.months).toFixed(2));
  // console.log({ exam: { visits: exams[0]?.visits || 0, amount: getCodeAmount(exams[0].code) } });
  return { totalCost, insuranceCoverage, userCost, monthlyCost };
};
