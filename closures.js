// function creatcounter() {
//     let count = 0;

//     return function(){
//         count++;
//         console.log(count)
//     }
// }

// const counter = creatcounter();
// counter()
// counter()
// counter()

//exercise

// function createstore(strorename) {
//     let cart = [];
//     return {
//         greeting: function (){
//             console.log(`Welcome ${strorename}`);
//         },
//         additem : function(item) {
//             return  cart.push(item);
//         },
//         printstate : function(){
//             console.log(cart);
//         }
//     }
// }

// const store = createstore("Pet Shop");
// store.greeting();
// store.additem("catnip");
// store.printstate();
// store.additem("Toy Mouse");
// store.printstate();

//exercise 1

function createmultipler(multipler) {
    return function(number){
        return number * multipler
        return createmultipler;
    }
    
}
const double = createmultipler(2);
console.log(double(5))
const triple = createmultipler(3)
console.log(triple(3))

//exercise 2
function creatvalidator(min, max) {
    return function (number) {
        return number >= min && number <=max;
    }
}

const isadult = creatvalidator(18,66)
console.log(isadult(20));
console.log(isadult(70));
