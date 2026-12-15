import type {
  LoginErrors,
  LoginFormValues,
  RegisterErrors,
  RegisterFormValues,
} from "../types/auth";

const validateEmail = (email: string): string | undefined => {
  if (!email.trim()) {
    return "Email is required";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email.trim())) {
    return "Enter a valid email address";
  }
};

const validatePassword = (password: string): string | undefined => {
  if (!password.trim()) {
    return "Password is required";
  }

  if (password.length < 4) {
    return "Password must contain at least 6 characters";
  }
};

export const validateLogin = (values: LoginFormValues): LoginErrors => {
  const errors: LoginErrors = {};

  const emailError = validateEmail(values.email);
  const passwordError = validatePassword(values.password);

  if (emailError) errors.email = emailError;
  if (passwordError) errors.password = passwordError;

  return errors;
};

export const validateRegister = (
  values: RegisterFormValues,
): RegisterErrors => {
  const errors: RegisterErrors = {};

  if (!values.name.trim()) {
    errors.name = "Name is required";
  } else if (values.name.trim().length < 2) {
    errors.name = "Name must contain at least 2 characters";
  }

  const emailError = validateEmail(values.email);
  const passwordError = validatePassword(values.password);

  if (emailError) errors.email = emailError;
  if (passwordError) errors.password = passwordError;

  return errors;
};
