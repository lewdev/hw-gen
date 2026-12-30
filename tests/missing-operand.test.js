const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const sets = vm.runInNewContext(
  fs.readFileSync(require.resolve("../src/js/hw-sets.js"), "utf8") + "\nhwSets"
);

for (const [name, operation] of [
  ["addition-find-addends", (x, y) => x + y],
  ["multiplication-find-multiple", (x, y) => x * y],
]) {
  test(name + " answers complete the equation", () => {
    for (let x = 2; x <= 9; x++) {
      for (let y = 2; y <= 9; y++) {
        const z = operation(x, y);
        const key = sets[name].answerKey;
        const answer = key ? key({ x, y, z }) : z;
        assert.equal(operation(x, answer), z);
      }
    }
  });
}
