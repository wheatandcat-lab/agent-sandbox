const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const path = require('node:path');
const test = require('node:test');

test('prints the FizzBuzz sequence from 1 through 100', () => {
  const script = path.join(__dirname, 'fizzbuzz.js');
  const output = execFileSync(process.execPath, [script], { encoding: 'utf8' });
  const cycle = [
    null, null, 'Fizz', null, 'Buzz', 'Fizz', null, null, 'Fizz', 'Buzz',
    null, 'Fizz', null, null, 'FizzBuzz',
  ];
  const expected = Array.from({ length: 100 }, (_, index) => (
    cycle[index % cycle.length] ?? String(index + 1)
  ));

  assert.equal(output, `${expected.join('\n')}\n`);
});
