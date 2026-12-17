export type Mode = "login" | "signup" | "forgot-password";
export type Field = "name" | "email" | "password" | "confirm";
export type Issues = Partial<Record<Field | "form", string>>;

export function validate(mode: Mode, data: FormData) {
  const errors: Issues = {};
  const read = (field: Field) => String(data.get(field) ?? "");
  const email = read("email").trim();
  if (mode === "signup" && !read("name").trim())
    errors.name = "Enter your full name.";
  if (!email) errors.email = "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = "Enter a valid email address.";
  if (mode !== "forgot-password") {
    const password = read("password");
    if (!password.trim()) errors.password = "Enter your password.";
    else if (mode === "signup" && password.length < 8)
      errors.password = "Use at least 8 characters.";
    if (mode === "signup") {
      if (!read("confirm")) errors.confirm = "Confirm your password.";
      else if (read("confirm") !== password)
        errors.confirm = "Passwords do not match.";
    }
  }
  return errors;
}

// This boundary intentionally receives no form data and creates no session.
export async function simulateRequest(mode: Mode) {
  await new Promise((resolve) => setTimeout(resolve, 900));
  return {
    login: "Login was simulated. You’re still signed out.",
    signup: "Sign up was simulated. No account was created.",
    "forgot-password": "Password reset was simulated. No email was sent.",
  }[mode];
}
