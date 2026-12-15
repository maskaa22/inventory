import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../redux/store";
import { register } from "../redux/auth/operations";
import { useNavigate } from "react-router-dom";
import "./Styles.css";
import type { RegisterErrors } from "../types/auth";
import { validateRegister } from "../utils/validation";
import { useTranslation } from "react-i18next";

const RegisterPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state: RootState) => state.auth);

  const { t } = useTranslation();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState<RegisterErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<keyof RegisterErrors, boolean>>
  >({});

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validateRegister({ name, email, password });

    setErrors(validationErrors);
    setTouched({ name: true, email: true, password: true });

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    try {
      await dispatch(register({ name, email, password })).unwrap();
      navigate("/login");
    } catch (error) {
      console.error("Registration failed:", error);
    }
  };

  const handleBlur = (field: keyof RegisterErrors) => {
    setTouched((prev) => ({ ...prev, [field]: true }));

    const validationErrors = validateRegister({ name, email, password });
    setErrors(validationErrors);
  };

  const hasErrors =
    Object.keys(validateRegister({ name, email, password })).length > 0;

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
        <h1 className="h3 text-center mb-4">Регистрация</h1>

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">
              Имя
            </label>
            <input
              id="name"
              type="text"
              className={`form-control ${touched.name && errors.name ? "is-invalid" : ""}`}
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={() => handleBlur("name")}
              required
            />
            {touched.name && errors.name && (
              <div className="invalid-feedback">{t(errors.name)}</div>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Почта
            </label>
            <input
              id="email"
              type="email"
              className={`form-control ${touched.email && errors.email ? "is-invalid" : ""}`}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => handleBlur("email")}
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
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={() => handleBlur("password")}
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
            {loading ? "Registering..." : "Зарегистрироваться"}
          </button>

          <p className="mt-3 mb-0">
            Уже есть аккаунт?{" "}
            <button
              type="button"
              className="btn btn-link p-0"
              style={{
                color: "#7cb342",
                textDecoration: "none",
              }}
              onClick={() => navigate("/login")}
            >
              Войти
            </button>
          </p>
        </form>
      </div>
    </main>
  );
};

export default RegisterPage;
