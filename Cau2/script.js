let number = 50;
let sum_3 = 0;
let sum_5 = 0;
let sum_35 = 0;
let sum = 0;
for (let i = 1; i <= number; i++) {
  if (i % 3 === 0) {
    if (i % 5 === 0) {
      console.log(`FizzBuzz`);
      sum_35++;
    } else {
      console.log(`Fizz`);
      sum_3++;
      sum += i;
    }
  } else if (i % 5 === 0) {
    console.log(`Buzz`);
    sum_5++;
  } else {
    console.log(`Số ${i} không chia hết cho 3, 5 và cả 3 và 5`);
  }
}
console.log(`---------------------------------`);
console.log(`Tổng của tất cả các số Fizz là ${sum}`);
console.log(`Tổng các Fizz là ${sum_3}`);
console.log(`Tổng các Buzz là ${sum_5}`);
console.log(`Tổng các FizzBuzz là ${sum_35}`);
