(function(root, factory) {
  const model = factory();
  if (typeof module === 'object' && module.exports) module.exports = model;
  else root.IrthPhysics = model;
})(typeof globalThis !== 'undefined' ? globalThis : this, function() {
  const waterDensity = 1;
  const steelDensity = 7.85;
  const hullVolume = 6;
  const steelMass = 2;
  function evaluate(shape, cargo = 0) {
    if (!['plate', 'hull'].includes(shape)) throw new Error('Unknown shape');
    if (!Number.isFinite(cargo) || cargo < 0) throw new Error('Invalid cargo');
    const mass = steelMass + cargo;
    const capacity = shape === 'plate' ? steelMass / steelDensity : hullVolume;
    const maxSupportedMass = waterDensity * capacity;
    return { mass, capacity, maxSupportedMass, floats: mass < maxSupportedMass };
  }
  return { evaluate, steelMass, waterDensity, hullVolume };
});
