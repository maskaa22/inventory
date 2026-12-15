import type {
  LoginErrors,
  LoginFormValues,
  RegisterErrors,
  RegisterFormValues,
} from "../types/auth";

const validateEmail = (email: string): string | undefined => {
  if (!email.trim()) {
    return "Необходимо указать адрес электронной почты";
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email.trim())) {
    return "Введите корректный адрес электронной почты";
  }
};

const validatePassword = (password: string): string | undefined => {
  if (!password.trim()) {
    return "Требуется пароль";
  }

  if (password.length < 4) {
    return "Не менее 4 символов";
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
    errors.name = "Необходимо указать имя";
  } else if (values.name.trim().length < 2) {
    errors.name = "Не менее 2 символов";
  }

  const emailError = validateEmail(values.email);
  const passwordError = validatePassword(values.password);

  if (emailError) errors.email = emailError;
  if (passwordError) errors.password = passwordError;

  return errors;
};
