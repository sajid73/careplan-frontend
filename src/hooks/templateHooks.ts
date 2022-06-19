export const replaceData = (text: any, user: any, cost: any, clientPlan: any) => {
    console.log(clientPlan)
    text = text.replaceAll("{totalvisit}", clientPlan.carePlan.visits);
    text = text.replaceAll("{totalCost}", cost.totalCost);
    text = text.replaceAll("{memberName}", user.firstName + ' ' + user.lastName);
    text = text.replaceAll("{monthlyCost}", cost.monthlyCost);
    return text;
}