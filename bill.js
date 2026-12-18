// bill.js -  split the bill between friends
const billText = "87";
const friends = 4;
const wallet = "25";
const bill = Number(billText);
const leftover = bill % friends;
const evenFriends = friends % 2 === 0;
const isEven = friends % 2 === 0;
const canPay = wallet >= bill && bill > 0;
console.log("Bill:", bill);
console.log("Friends:", friends);
console.log("Wallet:", wallet);
console.log("Leftover:", leftover);
console.log("Even friends:", evenFriends);
console.log("Is even:", isEven);
console.log("Can pay:", canPay);
console.log(Number("ten"))
//achvenebs NaN s radgan ar aris ricxvi