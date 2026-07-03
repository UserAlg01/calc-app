const { add, sub, multiply } = require('../src/calc');

test('adds two numbers', () => {
    expect(add(2, 3)).toBe(5);
});

test('subtracts two numbers', () => {
    expect(sub(5, 3)).toBe(2);
});

test('multiplies two numbers', () => {
    expect(multiply(4, 5)).toBe(20);
});