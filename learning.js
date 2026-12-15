
let hello = "Hello, World!"; 
 //Store strings using let. Variables can contain data which can then be called with the variable

console.log(hello);

const myBirthday = '07/26/2002';
let user = 'Nick'
// doing just age = '24' will cause a reference error in strict mode. 
// you could do commas to declare multiple like 
/* 
let user = 'Brian', age = 24, message = 'hello boyeee'
or declare each one indiivudally 
const user = 'nick'  - const are for vars that won't change often
let age = 24  - cause let can be re-assigned and since age changes
rule of thumb is use const by default until you know you are going to reassign the variable , then change to let
also related items like this should be an object like 
const user = {
 name: 'Nick',
 age: 24,
 message: 'hello',
 birthday: '07/26/2002'
 }
 we'll get into deeper details like pass by reference and pass by value, but that's later 
 but you can modify the object values like user.age = 25
 but can't do user = {} cause taht's reassignment. 
*/
/*
Good start! A few things I'd like you to investigate:

quick questions:
Should age be represented as a string or a number? What happens when you add 1 to each?

What is the difference between declaring a variable and assigning a value to it?

Can you declare multiple variables using a single let statement? What syntax is required?

When should you use const instead of let?

Since name, age and birthday describe the same person, how could you group these properties together using a JavaScript object?

Can you modify a property of an object declared with const? Why?

Experiment with these in your code and explain what you discover. This isn't blocking your progress, but these are important foundational concepts for backend development.
*/
    age = '24' // should be a number 24 also look up what happens in js when you add '24' + 24 and 24 + '24' etc. 
    message = 'hello';
