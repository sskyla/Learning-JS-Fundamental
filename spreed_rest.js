function addPrices(taxRate, ...prices) {
    let total = 0;

    for (let price of prices){
        total += price;
    }
    return total + (total * taxRate);
}

console.log(addPrices(0.1,10,20,30));

let prices = [5,15,25,35];

console.log(addPrices(0.2, ...prices));