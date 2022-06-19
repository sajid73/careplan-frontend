export const replaceData = (text: any, user: any) => {
    console.log(user)
    text = text.replaceAll("{totalvisit}", 37);
    text = text.replaceAll("{totalamount}", 45.00);
    text = text.replaceAll("{totalamount}", 45.00);
    text = text.replaceAll("{memberName}", user.firstName + ' ' + user.lastName);
    return text;
}