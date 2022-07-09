export const replaceData = (text: any, user: any, cost: any, clientPlan: any) => {
    console.log(clientPlan)
    text = text.replaceAll("{totalVisit}", clientPlan.carePlan.visits);
    text = text.replaceAll("{totalCost}", cost.totalCost);
    text = text.replaceAll("{memberName}", user.firstName + ' ' + user.lastName);
    text = text.replaceAll("{monthlyCost}", cost.monthlyCost);
    text = text.replaceAll("{totalMonths}", clientPlan.carePlan.months);
    text = text.replaceAll("{threeperweeks}", clientPlan.carePlan.frequency.threeperweek);
    text = text.replaceAll("{twoperweeks}", clientPlan.carePlan.frequency.twoperweek);
    text = text.replaceAll("{oneperweeks}", clientPlan.carePlan.frequency.oneperweek);
    return text;
}