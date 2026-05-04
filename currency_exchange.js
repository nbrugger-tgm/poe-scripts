var amount = process.argv[2];
var price = process.argv[3];

var x = amount/price;
var leftover = amount%price;

var toSell = amount-leftover;
var price = toSell/price;

console.log(price,":",amount-leftover);
