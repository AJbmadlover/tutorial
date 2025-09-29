//npm packages 
//for this sake of this chapter i installed bootstrap and lodash as a tutorial to learn how to install packages from npm 
// global method and local method 

//global method: npm install -g package name 

//local method: npm i package name ex: npm i lodash 

// so now i can use lodash in my programs here's how 

const lodash = require('lodash') // if i hadn't installed the package i wouldn't have been able to use it 

let items = [1,[2,[3,[4,[5]]]]];

//lodash has a property that is called flattenDeep, this method removes the nested arrays and makes the array into one array 

let newItems = lodash.flattenDeep(items);

console.log(items);
console.log(newItems)