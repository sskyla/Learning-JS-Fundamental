let  i = 1;
 do{
    console.log(i);
    i++;
 } while(i <=5);

 let number;

 do{
    number = prompt("Masukan angka 1 hingga 10");
 }while (number <1 || number >10) {
    console.log(`Silahkan masukan angkanya ${number}`);
 }

 //exercises
// 1.
 let number;
 let correect = 7;

do {
    number = prompt("Silahkan tebak angka dari 1 sampai 10.");
} while (parseInt(number) !== correect);

// 2.

 let email;

 do {
    email = prompt("Silahkan masukan email anda.");
 } while (email.length <= 5 || !email.includes("@")) ;

 console.log("Email valid:",email);