// Full name: Marvin [ADD YOUR FULL NAME]
// IV-BSIT C | N2 | 2026-11-22
function format(command, x, y, total) {
  const parts = ['Calculation: ' + command, 'Numbers: ' + x + ' / ' + y, 'Result: ' + total];
  return parts.join(' | ');
}
module.exports.format = format;
