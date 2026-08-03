console.log("Memulai Loop.");

for(let i =1; i<=5; i++){
     console.log(i);
}

console.log("Loop selesai");

let fruit = ["apel","cau","strawbery"];
for(let i = 0 ; i< fruit.length; i++){
    console.log(fruit[i]);
}

//exercise
for(let i =1; i<=20;i++){
    if(i %3){
        console.log("fiz");
    } else if(i % 5){
        console.log("Buzz");
    } else if (i % 3 & 5){
        console.log("FizzBuzz");
    }else{
        console.log(i);
    }
}

for(let i = 1; i<=20; i++) {

    if(i % 3 === 0 && i % 5 === 0) {
        console.log(`${i} - fizzBuz`);
    } else if (i % 3 === 0){
        console.log(`${i} - Fizz`);
    } else if (i % 5 === 0) {
        console.log(`${i}- Buzz`);
    } else{
        console.log(i);
    }
}