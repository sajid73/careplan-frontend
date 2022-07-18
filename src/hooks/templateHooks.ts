import { Data } from "../utils/interface";

export const replaceData = (text: any, user: any,  placeHolderData: Data) => {
    // const { progressExam, progressXray, foamRoller, denneRoll } = {};
    Object.keys(placeHolderData).forEach(key => {
        text = text.replaceAll(key, placeHolderData[key]);
    })
    // text = text.replaceAll("{totalVisit}", placeHolderData["{totalVisit}"]);
    // text = text.replaceAll("{totalCost}", cost.totalCost);
    text = text.replaceAll("{memberName}", user.firstName + " " + user.lastName);
    // text = text.replaceAll("{monthlyCost}", cost.monthlyCost);
    // text = text.replaceAll("{totalMonths}", clientPlan.carePlan.months);
    // text = text.replaceAll("{fiveperweek}", placeHolderData["{fivePerWeek}"]); // need to check
    // text = text.replaceAll("{fourperweek}", placeHolderData["{fourPerWeek}"]); // need to check
    // text = text.replaceAll("{threePerWeek}", placeHolderData["{threePerWeek}"]);
    // text = text.replaceAll("{twoperweek}", placeHolderData["{twoPerWeek}"]);
    // text = text.replaceAll("{oneperweek}", placeHolderData["{onePerWeek}"]);
    // text = text.replaceAll("{everyperweek}", placeHolderData["{everyPerWeek}"]);
    // text = text.replaceAll("{stageOfCare}", placeHolderData["{stageOfCare}"]);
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