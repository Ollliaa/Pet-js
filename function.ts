function transformEvenNumbers(values: number[]): number[] {
  const result: number[] = [];

  for (let i = 0; i < values.length; i++) {
    const num1 = values[i];
    if (num1 !== undefined && num1 % 2 === 0) {
      result.push(num1 * 10);
    }
  }

  return result;
}

function transformEvenNumbers1(values: number[]): number[] {
  return values.filter((value) => value % 2 === 0).map((value) => value * 10);
}
console.log(transformEvenNumbers([]));
console.log(transformEvenNumbers([1, 2, 3, 4]));
console.log(transformEvenNumbers([5, 7, 9]));
console.log(transformEvenNumbers([0, -2, 11]));
console.log(transformEvenNumbers1([]));
console.log(transformEvenNumbers1([1, 2, 3, 4]));
console.log(transformEvenNumbers1([5, 7, 9]));
console.log(transformEvenNumbers1([0, -2, 11]));
