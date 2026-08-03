for(let i =1; i<=10; i++){
    if (i === 5) {
        continue;
    }
    console.log(i);
}
console.log("Break and Continue")

for(let i =1; i<=10; i++) {
    if(i === 5) {
        break;
    }
    if(i % 2 === 0) {
        continue;
    }
    console.log(i);
}

let fruits =["apel","pisang","jeruk","mangga"];
let searchfruit = "jeruk";
let i= 0;

while (i< fruits.length) {
    if (fruits[i] === searchfruit) {
        console.log(`Found ${searchfruit} at indes ${i}`);
    }
    i++;
}

//exercises

let numbers =[1,2,3,4,5,6,7,8,9,10];

for(let number of numbers) {
    if(number % 3 === 0){
        continue;
    }
    if(number > 7){
        break;
    }
    console.log(number)
}