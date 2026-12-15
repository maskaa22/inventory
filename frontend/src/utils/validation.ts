import type {
  LoginErrors,
  LoginFormValues,
  RegisterErrors,
  RegisterFormValues,
} from "../types/auth";

const validateEmail = (email: string): string | undefined => {
  if (!email.trim()) {
    return "validation.emailRequired";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email.trim())) {
    return "validation.emailInvalid";
  }
};

const validatePassword = (password: string): string | undefined => {
  if (!password.trim()) {
    return "validation.passwordRequired";
  }

  if (password.length < 4) {
    return "validation.passwordMin";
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
    errors.name = "validation.nameRequired";
  } else if (values.name.trim().length < 2) {
    errors.name = "validation.nameMin";
  }

  const emailError = validateEmail(values.email);
  const passwordError = validatePassword(values.password);

  if (emailError) errors.email = emailError;
  if (passwordError) errors.password = passwordError;

  return errors;
};
