// Q1) Create an array of states in india.Remove all the names starting with vowels from the list. Use array.filter.
let states = ["Andhra Pradesh", "Odisha", "Uttar Pradesh", "Maharashtra", "Bihar", "Assam", "Kerala"];
let filteredStates = states.filter(state => !/^[aeiou]/i.test(state));
console.log(filteredStates); 



// Q2) let str = 'I love my India'
// output expected = 'India my love I'
// Write code for this.
console.log("_____________________________________________________");
let str = 'I love my India';
let reversedStr = str.split(' ').reverse().join(' ');
console.log(reversedStr);



// Q3) let string = 'INDIA'
// output = 'INDONESIA'
// Use array.splice
console.log("_____________________________________________________");
let string = 'INDIA';
let strArray = string.split('');
strArray.splice(3, 0, 'O', 'N', 'E', 'S',);
let newString = strArray.join('');
console.log(newString);



// Q4) Take any string with minimum 20 characters. Count number of consonant and vowel in the string.
console.log("_____________________________________________________");
let text = "This is a sample string with more than twenty characters.";
let vowels = text.match(/[aeiou]/gi);
let consonants = text.match(/[bcdfghjklmnpqrstvwxyz]/gi);
let vowelCount = vowels ? vowels.length : 0;
let consonantCount = consonants ? consonants.length : 0;
console.log(`Vowels: ${vowelCount}, Consonants: ${consonantCount}`);


// Q5) Write a function to replace wrong word with correct word in any sentance.
// Like this - correctfn(string, wrong, correct)
// Use string.replace in function.
console.log("_____________________________________________________");

function correctfn(sentence, wrong, correct) {
  return sentence.replace(wrong, correct);
}
console.log(correctfn("I love MEARN", "MEARN", "MERN"));



// Q6) inputArr = [1,2,3,9,10,7,5,4,3]
// answer = [9, 10, 7]
// User array.filter and return numbers greater than 5.
console.log("_____________________________________________________");
let inputArr = [1, 2, 3, 9, 10, 7, 5, 4, 3];
let resultArr = inputArr.filter(num => num > 5);
console.log(resultArr);


// Q7)
// const students = [
// { name: "Ram", scores: [80, 70, 60] },
// { name: "Mohan", scores: [80, 70, 90] },
// { name: "Sai", scores: [60, 70, 80] },
// { name: "Hemang", scores: [90, 90, 80, 80] },
// ];
// Output = [
// { name: "Ram", average: 70 },
// { name: "Mohan", average: 80 },
// { name: "Sai", average: 70 },
// { name: "Hemang", average: 85 },
// ];
// Use array.map and array.reduce.
console.log("_____________________________________________________");
const students = [
  { name: "Ram", scores: [80, 70, 60] },
  { name: "Mohan", scores: [80, 70, 90] },
  { name: "Sai", scores: [60, 70, 80] },
  { name: "Hemang", scores: [90, 90, 80, 80] },
];
let studentAverages = students.map(student => {
  let total = student.scores.reduce((acc, score) => acc + score, 0);
  let average = total / student.scores.length;
  return { name: student.name, average: average };
});
console.log(studentAverages);


// Q8) Write a function to find repeated sum of digits until there is only a single digit in the number.
// Example - 456 - 4+5+6 = 15 - 1+5 = 6.
console.log("_____________________________________________________");
function repeatedSum(num) {
  while (num >= 10) {
    num = num.toString().split('').reduce((acc, digit) => acc + parseInt(digit), 0);
  } 
    return num;
}
console.log(repeatedSum(689)); 
console.log(repeatedSum(9999)); 
console.log(repeatedSum(12345));


// Q9) Write a function to count the number of words in a paragraph.
console.log("_____________________________________________________");
function countWords(paragraph) {
  let words = paragraph.trim().split(/\s+/);
  return words.length;
}   
let paragraph = "This is a paragraph to count the number of words.";
console.log(countWords(paragraph));


// Q10) Write a function to reverse a string.
// Input - Hello
// Outpur - olleH
console.log("_____________________________________________________");
function reverseString(str) {
  return str.split('').reverse().join('');
}   
console.log(reverseString("Hello"));

// Q11)
// Input
// [
//     student1: {
//         subject1: 44,
//         subject2: 56,
//         subject3: 87,
//         subject4: 97,
//         subject5: 37
//     },
//     student2: {
//         subject1: 44,
//         subject2: 56,
//         subject3: 87,
//         subject4: 97,
//         subject5: 37
//     },
//     student3: {
//         subject1: 44,
//         subject2: 56,
//         subject3: 87,
//         subject4: 97,
//         subject5: 37
//     }
// ]
    
// Output: -
// [
//     student1: {
//         average: 44
//     },
//     student2: {
//         average: 44
//     },
//     student3: {
//         average: 44
//     }
// ]
// Write code to find average as mentioned above. Use array and object methods.
console.log("_____________________________________________________");
let data = {
  student1: { subject1: 44, subject2: 56, subject3: 87, subject4: 97, subject5: 37 },
  student2: { subject1: 44, subject2: 56, subject3: 87, subject4: 97, subject5: 37 },
  student3: { subject1: 44, subject2: 56, subject3: 87, subject4: 97, subject5: 37 }
};

let output = {};

for (let student in data) {
  let firstSubject = Object.values(data[student])[0]; 
  output[student] = { average: firstSubject };
}

console.log(output);

