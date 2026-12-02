// Full name: Marvin [ADD YOUR FULL NAME]
// IV-BSIT C | N2 | 2026-11-22
function add(left, right) {
  const answer = left + right;
  return answer;
}
function subtract(left, right) { return left - right; }
function multiply(left, right) { return left * right; }
function divide(left, right) {
  if (right !== 0) return left / right;
  throw new Error('Please use a nonzero denominator.');
}
function average(left, right) {
  return add(left, right) / 2;
}
module.exports.add = add;
module.exports.subtract = subtract;
module.exports.multiply = multiply;
module.exports.divide = divide;
module.exports.average = average;
