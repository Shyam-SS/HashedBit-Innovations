// 1. Write code to display from 1 to 100 but just even numbers.

for (let i = 1; i <= 100; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}


// 2. Write a function to calculate which can add, subtract, multiply and divide two numbers. Use switch inside function.
console.log("_____________________________________________________");

function calculate(num1, num2, operator) {
  let result;

  switch (operator) {
    case "+":
      result = num1 + num2;
      break;
    case "-":
      result = num1 - num2;
      break;
    case "*":
      result = num1 * num2;
      break;
    case "/":
      if (num2 !== 0) {
        result = num1 / num2;
      } else {
        result = "Error: Division by zero";
      }
      break;
    default:
      result = "Invalid operator";
  }

  return result;
}

console.log(calculate(10, 5, "+")); 
console.log(calculate(10, 5, "-")); 
console.log(calculate(10, 5, "*")); 
console.log(calculate(10, 5, "/")); 
console.log(calculate(10, 0, "/")); 



// 3. You need to write a function findTax() that takes a number type variable as an argument which is the salary of a person. You need to calculate the tax amount on his salary by using the Js switch control flow. The tax rates are given below.

// if 500000 >= salary > 0 then 0% tax on the entire salary.
// If 1000000 >= salary > 500000 then 10% tax on the entire salary.
// If 1500000 >= salary > 1000000 then 20% tax on the entire salary.
// If the salary > 1500000 then 30% tax on the entire salary.
console.log("_____________________________________________________");

function findTax(salary) {
  let tax;

  switch (true) {
    case (salary > 0 && salary <= 500000):
      tax = salary * 0; 
      break;
    case (salary > 500000 && salary <= 1000000):
      tax = salary * 0.10; 
      break;
    case (salary > 1000000 && salary <= 1500000):
      tax = salary * 0.20; 
      break;
    case (salary > 1500000):
      tax = salary * 0.30; 
      break;
    default:
      tax = "Invalid salary amount";
  }

  return tax;
}

console.log(findTax(400000));  
console.log(findTax(800000));  
console.log(findTax(1200000));  
console.log(findTax(2000000));  
console.log(findTax(-500));     



// 4. Write a function to perform this. You are given two numbers n1 and n2. You need to find the sum of the products of their corresponding digits. So, for a number n1= 6 and n2 = 34, you'll do (6*4)+(0*3) = 24.
console.log("_____________________________________________________");
function sumOfProducts(n1, n2) {
  let sum = 0;

  while (n1 > 0 || n2 > 0) {
    let d1 = n1 % 10;  
    let d2 = n2 % 10;  
    sum += d1 * d2;    
    n1 = Math.floor(n1 / 10); 
    n2 = Math.floor(n2 / 10);
  }

  return sum;
}

console.log(sumOfProducts(6, 34));   
console.log(sumOfProducts(123, 456));  
