function greet(name) {
    if(name === undefined){
        console.log(`Hello, Customer!`);
    }else {
        console.log(`Hello ${name}`);
    }
}

greet();
greet("asep");

//contoh default parameter 
function greet(name = "Customer") {
    console.log(`Hello, ${name}`);
}

greet();
greet("asepp");

//contoh lainya
function pesanan(item ="obat paten", jumlah =1) {
    console.log(`Anda memiliki pesanan ${jumlah} ${item}(s).`)
}

pesanan();
pesanan("generik");
pesanan("Salep 2")


//exercise 1
console.log("Exercise 1")
function greetcustomer(name, loyaltyLevel = "Reguler") {
    if(name === undefined) {
        console.log(`Hello customer your loyalty is ${loyaltyLevel} `)
    }else {
        console.log(`Hello ${name} your loyalty is ${loyaltyLevel}`)
    }
}

greetcustomer();

greetcustomer("Sky","vvip")

//exercise 2
console.log("Exercise 2")

function applyDiscount(price,cupponValue = 0, discountRate = 0.1) {
    let discount = price * discountRate;
    let finalPrice = price - discount - cupponValue ;
    return finalPrice;
}

console.log(applyDiscount(100));