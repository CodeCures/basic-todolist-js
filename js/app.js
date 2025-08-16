/**
 * function to initialize the application
 */

function initializeApp() {
    console.log("Application is initializing...");
}

initializeApp();

function sumValues(val1, val2){
    return val1 + val2;
}

const sum = sumValues(5, 10);

/**
 * arrays of 10 students
 */

const students = [
    { id: 1, name: "Alice", age: 20 },
    { id: 2, name: "Bob", age: 22 },
    { id: 3, name: "Charlie", age: 23 },
    { id: 4, name: "David", age: 21 },
    { id: 5, name: "Eva", age: 22 },
    { id: 6, name: "Frank", age: 24 },
    { id: 7, name: "Grace", age: 20 },
    { id: 8, name: "Hannah", age: 22 },
    { id: 9, name: "Ian", age: 23 },
    { id: 10, name: "Judy", age: 21 }
];


let allStudentsAge = students.reduce((total, student) => total + student.age, 0);


// console.log("Total age of all students:", sumValues(12, 30, 40));

function sumInitialValues(...values) {
    let total = 0;
    for (let value of values) {
        total += value;
    }

    return total;
}

const total = sumInitialValues(12, 30, 40, 50);

console.log("Total of initial values:", total);


/**
 * function that accepts a callback function
 */
function processValues(callback, ...values) {
    const result = callback(...values);
    console.log("Result:", result);
}

// function multiply(a, b) {
//     return a * b;
// }

multiply()