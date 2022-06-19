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
  let insuranceVisits = clientPlan.insuranceVisits;
  if(!clientPlan.carePlan) return {userCost: 0, totalCost: 0, insuranceCoverage: 0, monthlyCost: 0}
  if(clientPlan.caseType !== 'Insurance') insuranceVisits = 0;
  const totalVisits = clientPlan.carePlan.visits;
  const adjustment : any = Object.values(clientPlan.carePlan.Adjustments)[0];
  const exams = Object.values(clientPlan.carePlan.Exams);
  const xrays = Object.values(clientPlan.carePlan.XRays);
  const therapies = Object.values(clientPlan.carePlan.Therapies);
  const addOns = Object.values(clientPlan.carePlan.AddOns);

  const getAdjustmentCosts = () => {
    const code = codeList?.find((code: any) => adjustment.code === code.code);
    const amount = code?.amount?.[clientPlan.feeSchedule] || code?.amount?.[defaultFS._id] || 0;
    const covered = insuranceVisits * amount;
    const uncovered = (totalVisits - insuranceVisits) * amount;
    return {covered, uncovered};
  };

  const getCodeCost = (items: any) => {
      let covered = 0;
      let uncovered = 0;
      if (!items.length) return { covered, uncovered };

      items.forEach((item: any) => {
        const code = codeList?.find((code) => item.code === code.code);
        const amount = code?.amount?.[clientPlan.feeSchedule] || code?.amount?.[defaultFS._id] || 0;
        item.visits.forEach((vis: number) => {
          if (vis <= insuranceVisits) {
            covered += amount;
          } else {
            uncovered += amount;
          }
        });
      });
      return { covered, uncovered };
  }
  
  const adjustmentCost = getAdjustmentCosts();
  const examsCost = getCodeCost(exams);
  const xraysCost = getCodeCost(xrays);
  const therapiesCost = getCodeCost(therapies);
  const addonsCost = getCodeCost(addOns);
  const insuranceCoverage = adjustmentCost.covered + examsCost.covered + therapiesCost.covered + xraysCost.covered + addonsCost.covered;
  const userCost = adjustmentCost.uncovered + examsCost.uncovered + therapiesCost.uncovered + xraysCost.uncovered + addonsCost.uncovered;
  const totalCost = insuranceCoverage + userCost;
  const monthlyCost = Number((userCost / clientPlan.carePlan.months).toFixed(2));
  return { totalCost, insuranceCoverage, userCost, monthlyCost };
};
