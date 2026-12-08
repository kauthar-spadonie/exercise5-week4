// TODO: Create a multiline string using template literals
const userName = "Thabo";
const course = "Full-Stack JavaScript";
const week = 3;

const welcomeMessage = `Hello ${userName},

Welcome to ${course}!
You are currently on Week ${week} of your course.

Keep up the great work!`;

console.log(welcomeMessage);


// TODO: Create a function that uses template literals for HTML generation
function createUserCard(user) {
  return `
    <div class="user-card">
      <h2>${user.name}</h2>
      <p>Role: ${user.role}</p>
      <p>Location: ${user.city}</p>
    </div>
  `;
}


const userData = {
  name: "Thabo Mokoena",
  role: "Web Developer",
  city: "Cape Town"
};

const htmlOutput = createUserCard(userData);
console.log(htmlOutput);


const convertToSeconds = (minutes) => minutes * 60;


const fahrenheitToCelsius = (fahrenheit) => (fahrenheit - 32) * (5 / 9);


const sum = (n) => {
  if (typeof n !== "number" || n % 1 !== 0) {
    return "The value passed is not a number";
  }

  let total = 0;
  for (let i = 0; i <= n; i++) {
    total += i;
  }
  return total;
};


const createUserCard = (user) => `
  <div class="user-card">
    <h2>${user.name}</h2>
    <p>Role: ${user.role}</p>
    <p>Location: ${user.city}</p>
  </div>
`;


// TODO: Use arrow functions with array methods
const numbers = [10, 25, 30, 45, 50];


const doubled = numbers.map((num) => num * 2);


const aboveThirty = numbers.filter((num) => num > 30);


const firstOdd = numbers.find((num) => num % 2 !== 0);


const totalSum = numbers.reduce((total, num) => total + num, 0);


numbers.forEach((num) => console.log(`Number: ${num}`));

console.log("Doubled:", doubled);         
console.log("Above 30:", aboveThirty);    
console.log("First odd:", firstOdd);      
console.log("Total sum:", totalSum);