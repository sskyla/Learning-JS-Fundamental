let person = {
    name : "sky",
    age : 24,
    city : "Bandung"
};

for(let key in person) {
    if (typeof person[key] == "string"){
        console.log(`${key}: ${person[key]}`);
    }
}

//exercises

let books = [
    {
        title : "Psycology of money",
        author : " Morgan Housel",
        year : 2020,
    },
    {
        title   : "Atomic Habits",
        author  : "James Clear",
        year    : 2018, 
    }
];

for (let index = 0; index < books.length; index++){
    let book = books[index];

    for(let key in book){
        console.log(`${key} : ${book[key]}`);
    }
}