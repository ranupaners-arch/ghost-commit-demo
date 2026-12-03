// Simple login check for the demo app.
export function login(user, password) {
  if (!user || !password) return false;
  return user === "admin" && password === "hunter2";
}
