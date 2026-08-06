(function () {
    console.log("Function Sedang berjalan")
})();

(function (name) {
    console.log(`Hello ${name}`)
})("sky");

const result = (function () {
    const privatevariable = "Ini privasi boss"
    return privatevariable;
})();

console.log(result);

//exercise

(function (a,b) {
    console.log(a + b)
})(333,333)

const sum = (function(a,b) {
    return a + b;
})(111,222)

console.log(sum);