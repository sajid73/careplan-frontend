export const replaceData = (text: any, user: any, cost: any, clientPlan: any) => {
    console.log(clientPlan, 'client plan');
    // const { progressExam, progressXray, foamRoller, denneRoll } = {};
    text = text.replaceAll("{totalVisit}", clientPlan.carePlan.visits);
    text = text.replaceAll("{totalCost}", cost.totalCost);
    text = text.replaceAll("{memberName}", user.firstName + " " + user.lastName);
    text = text.replaceAll("{monthlyCost}", cost.monthlyCost);
    text = text.replaceAll("{totalMonths}", clientPlan.carePlan.months);
    text = text.replaceAll("{fiveperweeks}", clientPlan.carePlan.frequency.fiveperweek); // need to check
    text = text.replaceAll("{fourperweeks}", clientPlan.carePlan.frequency.threeperweek); // need to check
    text = text.replaceAll("{threeperweeks}", clientPlan.carePlan.frequency.threeperweek);
    text = text.replaceAll("{twoperweeks}", clientPlan.carePlan.frequency.twoperweek);
    text = text.replaceAll("{oneperweeks}", clientPlan.carePlan.frequency.oneperweek);
    text = text.replaceAll("{stageOfCare}", clientPlan.carePlan.stageOfCare);
//   text = text.replaceAll("{progressExam}", progressExam);
//   text = text.replaceAll("{progressXray}", progressXray);
//   text = text.replaceAll("{foamRoller}", foamRoller);
//   text = text.replaceAll("{denneRoll}", denneRoll);
//   text = text.replaceAll("{denneRoll}", denneRoll);
//   text = text.replaceAll("{denneRoll}", denneRoll);
    return text;
}

/*
    {totalVisit} @ {adjustmentCost} = {totalAdjustmentCost}
    {progreessExam} @ {examCost} = {progreessExam * cost}

*/ 