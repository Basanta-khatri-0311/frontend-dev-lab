// Check if a number is even or odd


let inputNumber = prompt("Enter a number")


function evenOdd(number) {
    if (inputNumber % 2 == 0) {
        console.log(`${number} is even`)
    }
    else {
        console.log(`${number} is odd`)
    }
}

evenOdd(inputNumber)


// Find the largest of 3 numbers

let inputnumber1 = prompt("Enter a number")
let inputnumber2 = prompt("Enter a number")
let inputnumber3 = prompt("Enter a number")


function largestNumber(inputnumber1, inputnumber2, inputnumber3) {
    if (inputnumber1 > inputnumber2 && inputnumber1 > inputnumber3) {
        console.log(`${inputnumber1} is the greatest number`)
    }
    else if (inputnumber2 > inputnumber1 && inputnumber2 > inputnumber3) {
        console.log(`${inputnumber2} is the greatest number`)
    }
    else {
        console.log(`${inputnumber3} is the greatest number`)
    }
}

largestNumber(inputnumber1, inputnumber2, inputnumber3)



// Print multiplication table for a given number
let multiplyer = prompt("Enter a number")


function multiplytable(number) {
    for (let index = 1; index <= 10; index++) {
        console.log(`${number} X ${index} = ${index * number}`)
    }
}

multiplytable(multiplyer)

