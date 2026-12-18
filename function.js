//! funtion theory
function sayHELLO(ism, yosh) {
    console.log(`hello ${ism}, I'm ${yosh}`);
    
}
sayHELLO ("jaho" , 15)
sayHELLO ("rustam" , 16)
sayHELLO ("jane" , 76)

//* return
function calculateNumber(a, b, c) {
    let d = a + c
    return d;
}

console.log(calculateNumber (5, 584, 5435));


//! type of functions
// function declaration
// function expression
// arrow function

// 1. function declaration
function sayHello() {
    console.log("Hello");
}

// 2. function expression
let calculateNumber = function() {
    // logic
};

// 3. arrow function
let addNumber = () => {
    // logic
};
