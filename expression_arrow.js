let shoppingchart = [];

let additem = function(item) {
    shoppingchart.push(item);
}

additem("catnip");
additem("canned food");

console.log(shoppingchart);

let itemcount = () => shoppingchart.length;

let itemlist = () => shoppingchart.join(",");
console.log(`There are ${itemcount()} item in your cart : ${itemlist()}`);

let additemarrow = (item) => {
    console.log(`add ${item} to shopping cart.`);
    return shoppingchart.push(item);
}

console.log(`item count is now ${additemarrow("Toy mouse")}`);


//exercise
console.log("exercise 1")

function rectangle(a,t) {
    return 0.5 * a * t;
}
console.log(`hasil dari luas segitiga ${rectangle(4,8)}`);

console.log("exercise 2")
let isEven = function (item) {
    return item % 2 === 0;
}
console.log(isEven(12));
console.log(isEven(13));

console.log('exercise 3')

const max = (a,b) => a > b ? a :b;

console.log(max(115,12));