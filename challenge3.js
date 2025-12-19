let evenNumber = 0;
let oddNumber = 0;

for (let number = 0; number < 20; number++){
    if (number % 2 === 0) {
    console.log(`${number} is even`);
    evenCount++;
  } else {
    console.log(`${number} is odd`);
    oddCount++;
  }
}