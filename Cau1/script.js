let number_input = prompt("Nhập vào một số nguyên n ");
let number = parseInt(number_input);
if (number % 2 === 0) {
  console.log(`Số ${number} là một số chẵn`);
} else if (number % 2 !== 0) {
  console.log(`Số ${number} là một số lẻ`);
} else {
  console.log(`Số ${number} không phải là một số hoặc là số 0`);
}
