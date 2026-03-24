
function generateArray(size = 10) {
  return Array.from({ length: size }, () => Math.random());
}

function sortDescending(arr) {
  return [...arr].sort((a, b) => b - a);
}

function findMin(arr) {
  return Math.min(...arr);
}

module.exports = { generateArray, sortDescending, findMin };