const test = require('node:test');
const assert = require('node:assert/strict');
const { evaluate } = require('./physics.js');
test('equal mass, different displacement limits', () => {
  assert.equal(evaluate('plate').mass, evaluate('hull').mass);
  assert.equal(evaluate('plate').floats, false);
  assert.equal(evaluate('hull').floats, true);
});
test('hull supports safe cargo but not an overflowing load', () => {
  assert.equal(evaluate('hull', 3).floats, true);
  assert.equal(evaluate('hull', 4).floats, false);
  assert.equal(evaluate('hull', 5).floats, false);
});
test('invalid inputs rejected', () => {
  assert.throws(() => evaluate('unknown'));
  assert.throws(() => evaluate('hull', -1));
  assert.throws(() => evaluate('hull', NaN));
});
