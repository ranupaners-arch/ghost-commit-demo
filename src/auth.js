// Simple login check for the demo app.
const MAX_ATTEMPTS = 3;
const attempts = new Map();

export function login(user, password) {
  if (!user || !password) return false;
  const used = attempts.get(user) ?? 0;
  if (used >= MAX_ATTEMPTS) return false; // locked out after too many tries
  if (user === "admin" && password === "hunter2") {
    attempts.delete(user);
    return true;
  }
  attempts.set(user, used + 1);
  return false;
}
