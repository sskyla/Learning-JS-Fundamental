let fruits = ["apel","pisang","melon"];

for(let fruit of fruits) {
    console.log(fruit);
}

let pesan = "hello";

for(let char of pesan){
    console.log(char);
}

let users = [
    {name: "sky", age: 20},
    {name: "christian", age: 25},
    {name: "asep", age: 26},
]

for(let user of users) {
    console.log(`Name: ${user.name} ${user.age} YO. `);
}

//exercises

let num = [1,2,3,4,5,6,7,8,9,10];

for(let number of num) {
    if(number % 2 === 0){
        console.log(number);
    }
}

let matrix = [
    [1,2,3],
    [4,5,6],
    [7,8,9],
]

for(let row of matrix){
    let sum = 0;

    for(let value of row){
        sum += value;
    }
    console.log(`Sum of ${row} is ${sum}`)
}