let itempage = 0;
let userpage = itempage ?? 10;

console.log(itempage);

function greet(name) {
    const username = name ?? "Customer";
    console.log(`Hello ${username}!!`);
}

greet(undefined);
greet("");
greet("Sky")

//exercises


function creatpetprofile(pet) {
    const nickname = pet.nickname ?? "unknow,";
    const favoritetoy = pet.favoritetoy ?? "Dont have favorite Toy";

    return (`Pet Profile : Nickname ${nickname} -  FavoriteToy ${favoritetoy}`);
}

console.log(creatpetprofile({nickname : "Senna", favoritetoy: "Ball"}));
console.log(creatpetprofile({favoritetoy : "Ball"}));