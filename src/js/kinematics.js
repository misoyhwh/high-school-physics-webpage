// Kinematics utilities
// s = v0*t + 0.5*a*t^2
export function displacement({ v0, a, t }) {
  if (!Number.isFinite(v0) || !Number.isFinite(a) || !Number.isFinite(t)) {
    throw new Error('Invalid input');
  }
  return v0 * t + 0.5 * a * t * t;
}

// v = v0 + a*t
export function finalVelocity({ v0, a, t }) {
  if (!Number.isFinite(v0) || !Number.isFinite(a) || !Number.isFinite(t)) {
    throw new Error('Invalid input');
  }
  return v0 + a * t;
}

