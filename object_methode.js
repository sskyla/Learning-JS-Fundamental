// let shoppingcart ={
//     items : [],
//     //Methode
//     additem : function(item) {
//         this.items.push(item)
//     },
//     listItem : function (item) {
//         if (this.items.length === 0) {
//             console.log("Your Cart is empety.");
//             return;
//         }
//         console.log("Your cart contain the following items :")
//         this.items.forEach((item,index) => {
//             console.log(`${index + 1}: ${item}`);
//         })
//     }
// }



// shoppingcart.additem("Catnip");
// shoppingcart.additem("canned food");

// shoppingcart.listItem();

//exercises

const contactBook = {
    contacts : [],

    addcontact : function (name,phone) {
        this.contacts.push({name,phone});
        console.log(`Contact ${name} has been add.`)    
    },
    listcontacts : function () {
         if (this.contacts.length === 0) {
            console.log("Your Contact is empety.");
            return;
        }
        console.log("Your Contacts : ")
        this.contacts.forEach(({name,phone}, index) => {
            console.log(`${index +1}: ${name} - ${phone}`);
        })
    },
    findcontacts :function (name) {
        const contact = this.contacts.find(contact => contact.name === name);
        contact 
        ?   console.log(`${contact.name}: ${contact.phone}`)
        :   console.log(`Contact ${name} not found.`);
    }
}

contactBook.addcontact("sky", "111-222-333-444")
contactBook.addcontact("christian", "555-666-777-888")

contactBook.listcontacts();
console.log("FindContact:")
contactBook.findcontacts("sky")
contactBook.findcontacts("budi")
