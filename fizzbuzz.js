for (let number = 1; number <= 100; number += 1) {
  let label = '';

  if (number % 3 === 0) label += 'Fizz';
  if (number % 5 === 0) label += 'Buzz';

  console.log(label || number);
}
