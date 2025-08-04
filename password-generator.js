const generator = require('generate-password'); // import the package

// generate a password
const password = generator.generate({
  length: 12,
  numbers: true,
  symbols: true,
  uppercase: true,
  lowercase: true,
  strict: true
});

console.log('Generated password:', password);
