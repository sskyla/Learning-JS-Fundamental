function greeting(name) {
    alert(`Hello ${name}.`)
}
function ProsesuserInput(callback) {
    const name = prompt("Silahkan Masukan Nama anda")
    callback(name);
}
ProsesuserInput(greeting);

//exercise

function prosesString(callback) {
    const str = prompt("Silahkan Masukan sebuah Kata.");
    const result = callback(str);
    
    alert(result);
}

function stringtoUpercase(str) {
    return str.toUpperCase();
}
function reversestring(str) {
    return str.split('').reverse().join('');
}

prosesString(stringtoUpercase);

prosesString(reversestring);