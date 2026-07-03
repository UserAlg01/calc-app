const { add, sub } = require('../src/calc');

test('adds two numbers', () => {
    expect(add(2, 3)).toBe(5);
});

test('subtracts two numbers', () => {
    expect(sub(5, 3)).toBe(2);
});