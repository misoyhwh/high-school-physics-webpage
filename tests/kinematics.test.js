import { displacement, finalVelocity } from '../src/js/kinematics.js';

describe('kinematics', () => {
  it('computes displacement with zero accel', () => {
    expect(displacement({ v0: 3, a: 0, t: 4 })).toBe(12);
  });

  it('computes displacement with accel', () => {
    expect(displacement({ v0: 0, a: 2, t: 3 })).toBe(9);
  });

  it('computes final velocity', () => {
    expect(finalVelocity({ v0: 5, a: -2, t: 2 })).toBe(1);
  });

  it('throws on invalid input', () => {
    let err;
    try { displacement({ v0: NaN, a: 1, t: 1 }); } catch (e) { err = e; }
    expect(Boolean(err)).toBe(true);
  });
});

