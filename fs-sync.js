const fs = require('fs');

const first = fs.readFileSync('./content/first.txt', 'utf8');

console.log(first)

const second = fs.readFileSync('./content/second.txt', 'utf8');

console.log(second);

fs.writeFileSync('./content/third.txt', `hello this is the combination of files "first.txt and second.txt": ${first}, ${second}`);