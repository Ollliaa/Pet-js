const numbers = [12, 25, 156, 135, 19, 58, 693, 896, 127, 872];
function getEvenNumbers(numbers) {
  return numbers.filter((num) => num % 2 === 0);
}
function getSum(numbers) {
  return numbers.reduce((accumulator, currentValue) => accumulator + currentValue, 0); //решала с чатом gpt, сама еще не до конца понимаю стерлочные функции и метод
}

console.log(getEvenNumbers(numbers));
console.log(getSum(numbers));
