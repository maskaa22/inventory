import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { SubmitEvent } from "react";
import type { AppDispatch, RootState } from "../redux/store";
import { login } from "../redux/auth/operations";
import { useNavigate } from "react-router-dom";
import "./Styles.css";
import type { LoginErrors } from "../types/auth";
import { validateLogin } from "../utils/validation";
import { useTranslation } from "react-i18next";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { t } = useTranslation();

  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const { loading, error } = useSelector((state: RootState) => state.auth);

  const [errors, setErrors] = useState<LoginErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<keyof LoginErrors, boolean>>
  >({});

  const handleBlur = (field: keyof LoginErrors) => {
    setTouched((prev) => ({ ...prev, [field]: true }));

    const validationErrors = validateLogin({ email, password });
    setErrors(validationErrors);
  };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateLogin({ email, password });
    setErrors(validationErrors);
    setTouched({ email: true, password: true });

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    dispatch(login({ email, password }))
      .unwrap()
      .then(() => navigate("/orders"));
  };

  const hasErrors = Object.keys(validateLogin({ email, password })).length > 0;

  return (
    <main className="container d-flex justify-content-center align-items-center min-vh-100">
      <div
        className="card shadow-sm p-4"
        style={{ width: "100%", maxWidth: "420px" }}
      >
        <div className="login-page__logo">
          <div className="login-page__logo-icon">
            <img src="/logo.svg" alt="Inventory" />
          </div>
          <div className="login-page__logo-text">INVENTORY</div>
        </div>

        <h1 className="h3 text-center mb-4">Вход</h1>

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Почта
            </label>
            <input
              id="email"
              type="email"
              className={`form-control ${
                touched.email && errors.email ? "is-invalid" : ""
              }`}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              onBlur={() => handleBlur("email")}
              placeholder="Введите почту"
              required
            />
            {touched.email && errors.email && (
              <div className="invalid-feedback">{t(errors.email)}</div>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Пароль
            </label>
            <input
              id="password"
              type="password"
              className={`form-control ${
                touched.password && errors.password ? "is-invalid" : ""
              }`}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              onBlur={() => handleBlur("password")}
              placeholder="Введите пароль"
              required
            />
            {touched.password && errors.password && (
              <div className="invalid-feedback">{t(errors.password)}</div>
            )}
          </div>

          <button
            type="submit"
            className="btn w-100"
            style={{
              backgroundColor: "#7cb342",
              borderColor: "#7cb342",
              color: " #fff ",
            }}
            disabled={loading || hasErrors}
          >
            {loading ? "Logging in..." : "Ввойти"}
          </button>

          <p className="mt-3">
            Нет аккаунта?{" "}
            <button
              type="button"
              className="btn btn-link p-0"
              style={{
                color: "#7cb342",
                textDecoration: "none",
              }}
              onClick={() => navigate("/register")}
            >
              Зарегистрироваться
            </button>
          </p>
        </form>
      </div>
    </main>
  );
};

export default LoginPage;
