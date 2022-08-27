import { codeStruct, ICareplan, IInsurance } from "../types";
import { Data } from "./interface";

// get covered visits
// uncovered visits
// covered exams
// uncovered exams
// covered addons
// uncovered addons
// covered therapy
// uncovered therapy
// covered xray

export interface SingleCodeBreakdown {
  code: number | string;
  quantity: number;
  defaultAmount: number;
  careplanAmount: number;
  defaultCost: number;
  careplanCost: number;
}

export interface CodeBreakdown {
  adjustments: SingleCodeBreakdown[];
  exams: SingleCodeBreakdown[];
  addOns: SingleCodeBreakdown[];
  therapies: SingleCodeBreakdown[];
  xrays: SingleCodeBreakdown[];
  [key: string]: SingleCodeBreakdown[];
}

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
  const placeHolderData: Data = {} as Data;
  const codesBreakdown: CodeBreakdown = {
    adjustments: [],
    exams: [],
    addOns: [],
    xrays: [],
    therapies: [],
  };
  let insuranceVisits = clientPlan.insuranceVisits;
  console.log(clientPlan, "plan");

  if (!clientPlan.carePlan)
    return {
      costSummary: { userCost: 0, totalCost: 0, insuranceCoverage: 0, monthlyCost: 0, defaultFeeScheduleCost: 0 },
      placeHolderData: {},
      codesBreakdown,
    };
  if (clientPlan.caseType !== "Insurance") insuranceVisits = 0;
  const adjustments: any = Object.values(clientPlan.carePlan.Adjustments);
  const exams = Object.values(clientPlan.carePlan.Exams);
  const xrays = Object.values(clientPlan.carePlan.XRays);
  const therapies = Object.values(clientPlan.carePlan.Therapies);
  const addOns = Object.values(clientPlan.carePlan.AddOns);

  const getCodeCost = (items: any, name: string) => {
    let covered = 0;
    let uncovered = 0;
    let defaultCost = 0;
    if (!items.length) return { covered, uncovered, defaultCost };

    items.forEach((item: any) => {
      const code = codeList?.find((code) => item.code == code.code);
      const amount = code?.amount?.[clientPlan.feeSchedule] || code?.amount?.[defaultFS._id] || 0;
      const defaultAmount = code?.amount?.[defaultFS?.id] || 0;
      const cost = defaultAmount * item.visits.length;
      defaultCost += cost;
      codesBreakdown[name] = [
        ...codesBreakdown[name],
        {
          code: item.code,
          quantity: item.visits.length,
          defaultAmount,
          defaultCost: cost,
          careplanAmount: amount,
          careplanCost: Number((amount * item.visits.length).toFixed(2)),
        },
      ];
      item.visits.forEach((vis: number) => {
        if (vis <= insuranceVisits) {
          covered += amount;
        } else {
          uncovered += amount;
        }
      });
    });
    return { covered, uncovered, defaultCost };
  };
  const adjustmentCost = getCodeCost(adjustments, "adjustments");
  const examsCost = getCodeCost(exams, "exams");
  const xraysCost = getCodeCost(xrays, "xrays");
  const therapiesCost = getCodeCost(therapies, "therapies");
  const addonsCost = getCodeCost(addOns, "addOns");
  const insuranceCoverage = Number(
    (
      adjustmentCost.covered +
      examsCost.covered +
      therapiesCost.covered +
      xraysCost.covered +
      addonsCost.covered
    ).toFixed(2)
  );
  const userCost = Number(
    (
      adjustmentCost.uncovered +
      examsCost.uncovered +
      therapiesCost.uncovered +
      xraysCost.uncovered +
      addonsCost.uncovered
    ).toFixed(2)
  );
  const totalCost = insuranceCoverage + userCost;
  const monthlyCost = Number((userCost / clientPlan.carePlan.months).toFixed(2));
  const defaultFeeScheduleCost =
    adjustmentCost.defaultCost +
    examsCost.defaultCost +
    therapiesCost.defaultCost +
    xraysCost.defaultCost +
    addonsCost.defaultCost;

  placeHolderData["{totalVisit}"] = clientPlan.carePlan.visits;
  placeHolderData["{totalCost}"] = totalCost;
  placeHolderData["{totalMonths}"] = clientPlan.carePlan.months;
  placeHolderData["{fivePerWeek}"] = clientPlan.carePlan.frequency.fiveperweek;
  placeHolderData["{fourPerWeek}"] = clientPlan.carePlan.frequency.fourperweek;
  placeHolderData["{threePerWeek}"] = clientPlan.carePlan.frequency.threeperweek;
  placeHolderData["{twoPerWeek}"] = clientPlan.carePlan.frequency.twoperweek;
  placeHolderData["{onePerWeek}"] = clientPlan.carePlan.frequency.oneperweek;
  placeHolderData["{everyPerWeek}"] = clientPlan.carePlan.frequency.everyperweek;
  placeHolderData["{stageOfCare}"] = clientPlan.stageOfCare;
  placeHolderData["{totalDefaultFeeSchedulePrice}"] = defaultFeeScheduleCost;
  placeHolderData["{totalCareplanPrice}"] = totalCost;
  placeHolderData["{outOfPocket}"] = userCost;
  placeHolderData["{insuranceCoverage}"] = insuranceCoverage;
  placeHolderData["{monthlyPrice}"] = monthlyCost;
  // placeHolderData["{patientName}"] = 'john doe';
  placeHolderData["{phaseOfDegeneration}"] = clientPlan.phaseOfDegenration;
  placeHolderData["{feeSchedule}"] = clientPlan.feeScheduleName;
  placeHolderData["{careplanTemplateName}"] = clientPlan.planName;
  // need to add placeholder data for exams, xray, addons and therapies like adjustment. But they have muiltiple items.
  const costSummary = { totalCost, insuranceCoverage, userCost, monthlyCost, defaultFeeScheduleCost };
  return { costSummary, placeHolderData, codesBreakdown };
};

// Update calculation steps
// Return default full cost
// user cost -> new calculation
// insurance coverage -> new calculation
// insurance savings -> new

export const insuranceCalculation = (
  codeList: codeStruct[],
  clientPlan: any,
  defaultFS: any,
  insurance: any = undefined
) => {
  const placeHolderData: Data = {} as Data;
  const codesBreakdown: CodeBreakdown = {
    adjustments: [],
    exams: [],
    addOns: [],
    xrays: [],
    therapies: [],
  };
  // console.log(clientPlan, "plan");
  const insuranceVisits = clientPlan.insuranceVisits;
  if (!clientPlan.carePlan)
    return {
      costSummary: {
        userCost: 0,
        totalCost: 0,
        insuranceCoverage: 0,
        monthlyCost: 0,
        defaultFeeScheduleCost: 0,
        insuranceSavings: 0,
      },
      placeHolderData: {},
      codesBreakdown,
    };
  if (!insurance) {
    insurance = {
      deductableLeft: 750,
      visitLeft: 19,
      coInsurance: .10,
    };
  }
  const calculations = {
    deductableMet: 0,
    insuranceCoverage: 0,
    insuranceSavings: 0,
    userCost: 0,
  };
  console.log(insurance, "insurance");
  for (let i = 0; i <= clientPlan.carePlan.visits; i++) {
    const adjustmentCost = getCodeCost(clientPlan.carePlan.Adjustments, i, clientPlan.feeSchedule, defaultFS._id, codeList);
    const examCost = getCodeCost(clientPlan.carePlan.Exams, i, clientPlan.feeSchedule, defaultFS._id, codeList);
    const xrayCost = getCodeCost(clientPlan.carePlan.XRays, i, clientPlan.feeSchedule, defaultFS._id, codeList);
    const addonsCost = getCodeCost(clientPlan.carePlan.AddOns, i, clientPlan.feeSchedule, defaultFS._id, codeList);
    const therapiesCost = getCodeCost(clientPlan.carePlan.Therapies, i, clientPlan.feeSchedule, defaultFS._id, codeList);
    const currentVisitCost = adjustmentCost + addonsCost + examCost + xrayCost + therapiesCost;
    console.log({adjustmentCost, examCost, xrayCost, addonsCost});
    if(insurance.deductableLeft > calculations.deductableMet + currentVisitCost){
      calculations.deductableMet += currentVisitCost;
    }else{
      // check current visit number, if inside allowed visits, apply co insurance pay
      // else add to user cost;
      // need to check xray is covered or not
      if(i <= insurance.visitLeft){
        const cost = currentVisitCost * insurance.coInsurance;
        calculations.insuranceSavings += currentVisitCost - cost;
        calculations.userCost += cost;
      }else{
        calculations.userCost += currentVisitCost;
      }
      console.log(calculations, 'calculations');
    }
  }
  console.log(calculations, 'calculations')
  return {
    costSummary: { userCost: 0, totalCost: 0, insuranceCoverage: 0, monthlyCost: 0, defaultFeeScheduleCost: 0 },
    placeHolderData: {},
    codesBreakdown,
  };
};

const getCodeCost = (planItem: any, i: number, feeSchedule: string, defaultFS: string, codeList: codeStruct[]) => {
  const cost = Object.values(planItem).map((codeItem: any) => {
      if(codeItem.visits.includes(i)){
        const code = codeList?.find((item) => item.code == codeItem.code);
        const amount = code?.amount[feeSchedule] || code?.amount[defaultFS] || 0;
        return amount;
      }
      return 0;
    }).reduce((total, current) => total + current, 0);
  return cost;
};

// strategy
/*
    deductableLeft = 1740
    userPay = 0
    insuranceCoverage = 0;
    insuranceSavings = 0;
    visit left = 19
    deductableMet = 0;

  * add current visit cost to deductable met until it remain less then deductable left
  * if it is going above deductable left, add to user cost
  * if visit number is less then visit left, calculate with user co insurance %
  * add cost to user cost
  * add savings to insurance savings
  * return calculation

*/
